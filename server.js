const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Serve static files
app.use(express.static(path.join(__dirname)));

// Game state management
const rooms = new Map();
const players = new Map(); // socketId -> player info

const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const MIN_PLAYERS = 10;
const MAX_PLAYERS = 100;
const GAME_TIMER = 25; // 25 seconds

// Room class
class Room {
    constructor(roomId) {
        this.roomId = roomId;
        this.players = new Map(); // socketId -> player data
        this.gameState = 'waiting'; // waiting, ready, playing, ended
        this.timer = GAME_TIMER;
        this.timerInterval = null;
        this.colorCounts = {};
        COLORS.forEach(color => {
            this.colorCounts[color] = 0;
        });
        this.winners = [];
        this.createdAt = Date.now();
    }

    addPlayer(socketId, playerName) {
        if (this.players.size >= MAX_PLAYERS) {
            return false;
        }
        
        this.players.set(socketId, {
            socketId,
            playerName: playerName || `Player${this.players.size + 1}`,
            color: null,
            joinedAt: Date.now()
        });
        
        return true;
    }

    removePlayer(socketId) {
        const player = this.players.get(socketId);
        if (player && player.color) {
            this.colorCounts[player.color]--;
        }
        this.players.delete(socketId);
        
        // If game is playing and player leaves, check if we need to end game
        if (this.gameState === 'playing' && this.players.size < MIN_PLAYERS) {
            this.endGame();
        }
    }

    selectColor(socketId, color) {
        if (this.gameState !== 'playing') return false;
        if (!COLORS.includes(color)) return false;
        
        const player = this.players.get(socketId);
        if (!player) return false;
        
        // Remove previous color selection
        if (player.color) {
            this.colorCounts[player.color]--;
        }
        
        // Set new color
        player.color = color;
        this.colorCounts[color]++;
        
        return true;
    }

    canStart() {
        return this.players.size >= MIN_PLAYERS && this.gameState === 'waiting';
    }

    startGame() {
        if (!this.canStart()) return false;
        
        this.gameState = 'playing';
        this.timer = GAME_TIMER;
        
        // Reset color counts
        COLORS.forEach(color => {
            this.colorCounts[color] = 0;
        });
        
        // Start countdown
        this.timerInterval = setInterval(() => {
            this.timer--;
            
            // Broadcast timer update
            io.to(this.roomId).emit('timer-update', {
                timeLeft: this.timer,
                colorCounts: { ...this.colorCounts }
            });
            
            if (this.timer <= 0) {
                this.endGame();
            }
        }, 1000);
        
        return true;
    }

    endGame() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        this.gameState = 'ended';
        
        // Calculate winners (least chosen color)
        const counts = Object.entries(this.colorCounts)
            .filter(([color, count]) => count > 0)
            .map(([color, count]) => ({ color, count }));
        
        if (counts.length === 0) {
            this.winners = [];
        } else {
            const minCount = Math.min(...counts.map(c => c.count));
            this.winners = counts
                .filter(c => c.count === minCount)
                .map(c => c.color);
        }
        
        // Broadcast game end
        io.to(this.roomId).emit('game-ended', {
            winners: this.winners,
            colorCounts: { ...this.colorCounts },
            minCount: this.winners.length > 0 ? 
                this.colorCounts[this.winners[0]] : 0
        });
        
        // Reset after 10 seconds
        setTimeout(() => {
            this.resetRoom();
        }, 10000);
    }

    resetRoom() {
        this.gameState = 'waiting';
        this.timer = GAME_TIMER;
        this.winners = [];
        COLORS.forEach(color => {
            this.colorCounts[color] = 0;
        });
        
        // Reset all player colors
        this.players.forEach(player => {
            player.color = null;
        });
        
        io.to(this.roomId).emit('room-reset', {
            players: this.getPlayersList(),
            playerCount: this.players.size
        });
    }

    getPlayersList() {
        return Array.from(this.players.values()).map(p => ({
            socketId: p.socketId,
            playerName: p.playerName,
            color: p.color
        }));
    }

    getRoomInfo() {
        return {
            roomId: this.roomId,
            playerCount: this.players.size,
            maxPlayers: MAX_PLAYERS,
            minPlayers: MIN_PLAYERS,
            gameState: this.gameState,
            timer: this.timer,
            colorCounts: { ...this.colorCounts },
            canStart: this.canStart()
        };
    }
}

// Helper functions
function createRoom() {
    const roomId = `room-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const room = new Room(roomId);
    rooms.set(roomId, room);
    return room;
}

function findAvailableRoom() {
    for (const [roomId, room] of rooms.entries()) {
        if (room.gameState === 'waiting' && room.players.size < MAX_PLAYERS) {
            return room;
        }
    }
    return null;
}

function getOrCreateRoom() {
    let room = findAvailableRoom();
    if (!room) {
        room = createRoom();
    }
    return room;
}

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log(`Player connected: ${socket.id}`);

    // Get available rooms list
    socket.on('get-rooms', () => {
        const roomsList = Array.from(rooms.values())
            .filter(room => room.gameState === 'waiting')
            .map(room => ({
                roomId: room.roomId,
                playerCount: room.players.size,
                maxPlayers: MAX_PLAYERS,
                minPlayers: MIN_PLAYERS,
                canStart: room.canStart()
            }));
        
        socket.emit('rooms-list', roomsList);
    });

    // Join a specific room
    socket.on('join-room', (data) => {
        const { roomId, playerName } = data || {};
        
        let room;
        if (roomId && rooms.has(roomId)) {
            room = rooms.get(roomId);
        } else {
            room = getOrCreateRoom();
        }
        
        if (room.gameState !== 'waiting') {
            socket.emit('error', { message: 'Room is not accepting new players' });
            return;
        }
        
        if (room.addPlayer(socket.id, playerName)) {
            socket.join(room.roomId);
            players.set(socket.id, {
                socketId: socket.id,
                roomId: room.roomId,
                playerName: playerName || `Player${room.players.size}`
            });
            
            // Notify room of new player
            io.to(room.roomId).emit('player-joined', {
                roomInfo: room.getRoomInfo(),
                players: room.getPlayersList()
            });
            
            socket.emit('joined-room', {
                roomId: room.roomId,
                roomInfo: room.getRoomInfo(),
                players: room.getPlayersList()
            });
        } else {
            socket.emit('error', { message: 'Room is full' });
        }
    });

    // Leave room
    socket.on('leave-room', () => {
        const player = players.get(socket.id);
        if (player && player.roomId) {
            const room = rooms.get(player.roomId);
            if (room) {
                room.removePlayer(socket.id);
                socket.leave(player.roomId);
                
                io.to(player.roomId).emit('player-left', {
                    roomInfo: room.getRoomInfo(),
                    players: room.getPlayersList()
                });
                
                // Clean up empty rooms
                if (room.players.size === 0 && room.gameState === 'waiting') {
                    rooms.delete(player.roomId);
                }
            }
        }
        players.delete(socket.id);
    });

    // Start game (only if room has enough players)
    socket.on('start-game', () => {
        const player = players.get(socket.id);
        if (!player || !player.roomId) {
            socket.emit('error', { message: 'You are not in a room' });
            return;
        }
        
        const room = rooms.get(player.roomId);
        if (!room) {
            socket.emit('error', { message: 'Room not found' });
            return;
        }
        
        if (room.startGame()) {
            io.to(room.roomId).emit('game-started', {
                timer: room.timer,
                colorCounts: { ...room.colorCounts }
            });
        } else {
            socket.emit('error', { 
                message: `Need at least ${MIN_PLAYERS} players to start` 
            });
        }
    });

    // Select color
    socket.on('select-color', (data) => {
        const { color } = data || {};
        const player = players.get(socket.id);
        
        if (!player || !player.roomId) {
            socket.emit('error', { message: 'You are not in a room' });
            return;
        }
        
        const room = rooms.get(player.roomId);
        if (!room) {
            socket.emit('error', { message: 'Room not found' });
            return;
        }
        
        if (room.selectColor(socket.id, color)) {
            // Broadcast updated color counts
            io.to(room.roomId).emit('color-selected', {
                socketId: socket.id,
                color: color,
                colorCounts: { ...room.colorCounts },
                playerName: player.playerName
            });
        }
    });

    // Get room info
    socket.on('get-room-info', () => {
        const player = players.get(socket.id);
        if (player && player.roomId) {
            const room = rooms.get(player.roomId);
            if (room) {
                socket.emit('room-info', room.getRoomInfo());
            }
        }
    });

    // Disconnect handling
    socket.on('disconnect', () => {
        console.log(`Player disconnected: ${socket.id}`);
        
        const player = players.get(socket.id);
        if (player && player.roomId) {
            const room = rooms.get(player.roomId);
            if (room) {
                room.removePlayer(socket.id);
                socket.leave(player.roomId);
                
                io.to(player.roomId).emit('player-left', {
                    roomInfo: room.getRoomInfo(),
                    players: room.getPlayersList()
                });
                
                // Clean up empty rooms
                if (room.players.size === 0 && room.gameState === 'waiting') {
                    rooms.delete(player.roomId);
                }
            }
        }
        players.delete(socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 TRC Game Server running on port ${PORT}`);
    console.log(`📡 Socket.IO server ready for connections`);
    console.log(`🎮 Game rules: ${MIN_PLAYERS}-${MAX_PLAYERS} players, ${GAME_TIMER}s timer`);
});


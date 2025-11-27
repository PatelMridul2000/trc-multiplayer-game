// Game state
let gameState = {
    timeLeft: 25,
    isGameActive: false,
    isReady: false,
    playerChoice: null,
    colorCounts: {
        red: 0,
        yellow: 0,
        white: 0,
        black: 0,
        blue: 0,
        green: 0
    },
    totalPlayers: 0
};

// Simulate other players joining and making choices
let simulatedPlayers = [];
let timerInterval;
let addPlayerInterval;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    addEventListeners();
    // Don't start game automatically - wait for ready button
});

// Start game when ready button is clicked
function startGame() {
    if (gameState.isReady) return; // Already started
    
    gameState.isReady = true;
    gameState.isGameActive = true;
    
    // Hide ready button
    document.getElementById('readySection').style.display = 'none';
    
    // Show game elements
    document.getElementById('timerContainer').style.display = 'block';
    document.getElementById('totalPlayersContainer').style.display = 'block';
    document.getElementById('colorsGrid').style.display = 'grid';
    document.getElementById('distributionChart').style.display = 'block';
    document.getElementById('gameStatus').textContent = 'Select your color!';
    
    // Start the game
    initGame();
}

// Initialize game
function initGame() {
    startTimer();
    simulateOtherPlayers();
    updateDisplay();
}

// Add event listeners to color options
function addEventListeners() {
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', () => {
            const color = option.dataset.color;
            selectColor(color);
        });
    });
}

// Start countdown timer
function startTimer() {
    timerInterval = setInterval(() => {
        gameState.timeLeft--;
        document.getElementById('timer').textContent = gameState.timeLeft;
        
        if (gameState.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// Simulate other players joining and selecting colors
function simulateOtherPlayers() {
    const colors = ['red', 'yellow', 'white', 'black', 'blue', 'green'];
    
    // Clear any existing interval
    if (addPlayerInterval) {
        clearInterval(addPlayerInterval);
    }
    
    // Add players throughout the game
    addPlayerInterval = setInterval(() => {
        if (!gameState.isGameActive) {
            clearInterval(addPlayerInterval);
            return;
        }

        // Randomly add 1-3 players
        const playersToAdd = Math.floor(Math.random() * 3) + 1;
        
        for (let i = 0; i < playersToAdd; i++) {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            const player = {
                id: Date.now() + Math.random(),
                color: randomColor,
                joinTime: Date.now()
            };
            
            simulatedPlayers.push(player);
            gameState.colorCounts[randomColor]++;
            gameState.totalPlayers++;
        }
        
        updateDisplay();
    }, Math.random() * 2000 + 500); // Add players every 0.5-2.5 seconds
}

// Handle color selection
function selectColor(color) {
    if (!gameState.isGameActive) return;
    
    if (gameState.playerChoice) {
        document.querySelector(`[data-color="${gameState.playerChoice}"]`).classList.remove('selected');
    }
    
    gameState.playerChoice = color;
    
    document.querySelector(`[data-color="${color}"]`).classList.add('selected');
    document.getElementById('gameStatus').textContent = `You selected ${color.toUpperCase()}!`;
    
    updateDisplay();
}

// Update display with current counts
function updateDisplay() {
    const totalParticipants = gameState.totalPlayers + (gameState.playerChoice ? 1 : 0);
    
    Object.keys(gameState.colorCounts).forEach(color => {
        const totalCount = getTotalColorCount(color);
        document.getElementById(`count-${color}`).textContent = totalCount;
        
        const bar = document.getElementById(`bar-${color}`);
        if (bar) {
            const percentage = totalParticipants > 0 ? (totalCount / totalParticipants) * 100 : 0;
            bar.style.width = `${percentage}%`;
            bar.textContent = totalCount;
        }
    });
    
    document.getElementById('totalPlayers').textContent = totalParticipants;
}

// End game and determine winner
function endGame() {
    clearInterval(timerInterval);
    if (addPlayerInterval) {
        clearInterval(addPlayerInterval);
    }
    gameState.isGameActive = false;
    
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.add('disabled');
    });
    
    const totals = Object.keys(gameState.colorCounts).map(color => ({
        color,
        count: getTotalColorCount(color)
    }));
    
    const eligibleTotals = totals.filter(entry => entry.count > 0);
    let winningColors = [];
    let minCount = 0;
    
    if (eligibleTotals.length > 0) {
        minCount = Math.min(...eligibleTotals.map(entry => entry.count));
        winningColors = eligibleTotals
            .filter(entry => entry.count === minCount)
            .map(entry => entry.color);
    }
    
    const statusEl = document.getElementById('gameStatus');
    statusEl.classList.remove('winner-announcement');
    
    let statusText = '';
    if (gameState.playerChoice === null) {
        statusText = "Game Over! You didn't select a color.";
    } else if (winningColors.includes(gameState.playerChoice)) {
        statusText = `🎉 YOU WIN! ${gameState.playerChoice.toUpperCase()} had the fewest players (${minCount})!`;
        statusEl.classList.add('winner-announcement');
    } else if (winningColors.length > 0) {
        const winningColor = winningColors[0];
        const playerCount = totals.find(entry => entry.color === gameState.playerChoice)?.count || 0;
        statusText = `You lose! ${winningColor.toUpperCase()} won with only ${minCount} players. You chose ${gameState.playerChoice.toUpperCase()} (${playerCount} players).`;
    } else {
        statusText = "Round ended with no winning color.";
    }
    
    statusEl.textContent = statusText;
    document.getElementById('restartBtn').style.display = 'inline-block';
}

// Restart game
function restartGame() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    if (addPlayerInterval) {
        clearInterval(addPlayerInterval);
    }
    
    gameState = {
        timeLeft: 25,
        isGameActive: false,
        isReady: false,
        playerChoice: null,
        colorCounts: {
            red: 0,
            yellow: 0,
            white: 0,
            black: 0,
            blue: 0,
            green: 0
        },
        totalPlayers: 0
    };
    
    simulatedPlayers = [];
    
    // Reset UI - show ready button, hide game elements
    document.getElementById('readySection').style.display = 'block';
    document.getElementById('timerContainer').style.display = 'none';
    document.getElementById('totalPlayersContainer').style.display = 'none';
    document.getElementById('colorsGrid').style.display = 'none';
    document.getElementById('distributionChart').style.display = 'none';
    document.getElementById('restartBtn').style.display = 'none';
    
    document.getElementById('timer').textContent = '25';
    const statusEl = document.getElementById('gameStatus');
    statusEl.textContent = 'Click "Ready to Play" to start!';
    statusEl.classList.remove('winner-announcement');
    
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('disabled', 'selected');
    });
    
    updateDisplay();
}

function getTotalColorCount(color) {
    const botCount = gameState.colorCounts[color] || 0;
    return botCount + (gameState.playerChoice === color ? 1 : 0);
}

// Utility function to get random integer between min and max
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Utility function to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
# TRC - The Room of Colors

A real-time multiplayer color selection game where players compete to choose the least popular color.

## 🎮 Game Rules

- **Minimum Players**: 10 players required to start a game
- **Maximum Players**: 100 players per room
- **Timer**: 25 seconds to select a color
- **Winning Condition**: Players who choose the least selected color win
- **Colors**: Red, Blue, Green, Yellow, Purple, Orange

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:3000` by default.

### Accessing the Game

1. **Play with Bot** (Single Player):
   - Open `pages/play-with-bot.html` in your browser
   - No server required

2. **Play with Real People** (Multiplayer):
   - Make sure the server is running
   - Open `pages/play-with-people.html` in your browser
   - Or access via `http://localhost:3000/pages/play-with-people.html`

## 📁 Project Structure

```
game_project/
├── server.js              # Socket.IO server for multiplayer
├── package.json           # Dependencies and scripts
├── index.html             # Main landing page
├── pages/
│   ├── play-with-bot.html      # Single player bot game
│   └── play-with-people.html   # Multiplayer game
├── js/
│   ├── main.js            # Landing page logic
│   ├── bot-game.js        # Bot game logic
│   └── bot-game-alt.js    # Alternative bot game logic
└── css/
    ├── main.css           # Landing page styles
    ├── bot-game.css       # Bot game styles
    └── bot-game-alt.css   # Alternative bot game styles
```

## 🌐 Deployment

### Local Network Deployment

To allow players on your local network to join:

1. Find your local IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig` or `ip addr`

2. Update `SERVER_URL` in `pages/play-with-people.html`:
   ```javascript
   const SERVER_URL = 'http://YOUR_IP_ADDRESS:3000';
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Share the IP address with players on your network

### Production Deployment

#### Option 1: Same Domain (Recommended)

If deploying to a platform like Heroku, Vercel, or Railway:

1. The server serves static files, so both frontend and backend are on the same domain
2. Update `SERVER_URL` in `pages/play-with-people.html`:
   ```javascript
   const SERVER_URL = window.location.origin;
   ```

3. Set environment variable for port:
   ```bash
   PORT=3000 npm start
   ```

#### Option 2: Separate Frontend/Backend

If frontend and backend are on different domains:

1. Update CORS settings in `server.js`:
   ```javascript
   cors: {
       origin: "https://your-frontend-domain.com",
       methods: ["GET", "POST"]
   }
   ```

2. Update `SERVER_URL` in `pages/play-with-people.html`:
   ```javascript
   const SERVER_URL = 'https://your-backend-domain.com';
   ```

### Platform-Specific Deployment

#### Heroku

1. Create `Procfile`:
   ```
   web: node server.js
   ```

2. Deploy:
   ```bash
   git push heroku main
   ```

#### Railway / Render

1. Set `PORT` environment variable (auto-set by platform)
2. Deploy via Git or CLI

#### Vercel / Netlify

For serverless deployment, you may need to:
- Use Vercel Serverless Functions for Socket.IO
- Or deploy backend separately on Railway/Heroku

## 🔧 Configuration

### Environment Variables

- `PORT`: Server port (default: 3000)

### Game Settings

Edit these constants in `server.js`:
- `MIN_PLAYERS`: Minimum players to start (default: 10)
- `MAX_PLAYERS`: Maximum players per room (default: 100)
- `GAME_TIMER`: Game duration in seconds (default: 25)

## 🐛 Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Try a different port: `PORT=3001 npm start`

### Can't connect to server
- Ensure server is running
- Check firewall settings
- Verify SERVER_URL in `play-with-people.html`

### Players not seeing updates
- Check browser console for errors
- Verify Socket.IO connection status
- Ensure server is accessible from client

## 📝 Features

- ✅ Real-time multiplayer gameplay
- ✅ Multiple rooms support
- ✅ Live color distribution tracking
- ✅ Automatic room management
- ✅ Connection status indicators
- ✅ Responsive design (mobile-friendly)

## 🎯 Future Enhancements

- User authentication
- Player profiles and statistics
- Entry fees and prize pools
- Tournament mode
- Chat functionality
- Spectator mode

## 📄 License

MIT License

## 👥 Contributing

Feel free to submit issues and enhancement requests!



# Rock Paper Scissors Game

A web-based rock-paper-scissors game with a graphical interface running on localhost:8080.

## How to Run

1. Install dependencies (first time only):
```powershell
cd "e:\batu gunting kertas"
npm install
```

2. Start the game server in development mode:
```powershell
npm run dev
```

3. Or build and run in production mode:
```powershell
npm run build
## Rock Paper Scissors — Local Web Demo

This repository contains a small rock-paper-scissors web game served from a local Node.js server.

Summary of the current (fixed) implementation
- Server: plain JavaScript (`server.js`) using Express
- Frontend: static files in `public/` — `index.html`, `styles.css` and `game.js`
- Port: the server listens on port 3000 by default

Quick start (Windows PowerShell)
1. Install dependencies (first time only):

```powershell
cd "e:\batu gunting kertas"
npm install
```

2. Start the server:

```powershell
npm start
# or
node server.js
```

3. Open the game in your browser:

http://localhost:3000

What you'll see
- A simple graphical UI with three buttons: Rock (🪨), Paper (📄) and Scissors (✂️)
- Click a button to play; the page shows your choice, the computer's choice, and the result.

Endpoints
- `/` — serves the game page (`public/index.html`)
- `/health` — simple health check that returns `OK`

Files of interest
- `server.js` — Express server that serves static files from `public/`
- `public/index.html` — the game UI
- `public/styles.css` — styles
- `public/game.js` — frontend logic (handles clicks and decides the winner)

Troubleshooting
- If the page doesn't load, confirm the server is running and listening on port 3000. In PowerShell you should see a message like:

```
Server is running at http://localhost:3000
```

- If you get a blank page or buttons don't respond:
	- Open the browser DevTools (F12) → Console and look for errors. Copy any errors here and I will help.
	- Make sure `public/game.js` is being requested (check server logs or Network tab).
	- Press Ctrl+F5 to hard-refresh and clear cached JS/CSS.

- If `npm install` fails with JSON errors, the `package.json` may be malformed. Run `npm install` again and paste the error if it appears.

Stopping the server
- Press Ctrl+C in the terminal where the server is running to stop it.

Next steps I can help with
- Add a running score counter (client-side only)
# Rock Paper Scissors — Local Web Demo (brief)

Run a tiny Rock‑Paper‑Scissors web game locally. The server uses Express and serves static files from `public/`.

Quick run (PowerShell)

# Rock Paper Scissors — Local Web Demo

[![Local Demo](https://img.shields.io/badge/demo-local-green)](http://localhost:3000)

Run a small Rock‑Paper‑Scissors web game locally. The Express server serves static files from `public/`.

## Technology Stack

### Backend

- **Node.js** - Runtime environment for the server
- **Express.js** - Web application framework for serving static files and handling routes
- **TypeScript** - For type-safe JavaScript development

### Frontend

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
- **Vanilla JavaScript** - Game logic and DOM manipulation

### Development Tools

- **npm** - Package manager and script runner
- **TypeScript Compiler** - For compiling TypeScript to JavaScript
- **nodemon** - Development server with hot reload

## Project Structure

```plaintext
batu gunting kertas/
├── public/               # Static files served to the browser
│   ├── index.html       # Game interface
│   ├── styles.css       # Game styling
│   └── game.js          # Frontend game logic
├── server.js            # Express server setup
├── package.json         # Project dependencies and scripts
└── README.md           # Project documentation
```

## Features

- Simple and intuitive user interface
- Real-time game results
- Computer opponent with random choice selection
- Responsive design for different screen sizes

## Quick start (PowerShell)

1. Install dependencies (first run only):

```powershell
cd "e:\batu gunting kertas"
npm install
```

1. Start the server:

```powershell
npm start
# or
node server.js
```

1. Open in your browser:

[http://localhost:3000](http://localhost:3000)

What you get

- server: `server.js` (Express)
- frontend: `public/index.html`, `public/styles.css`, `public/game.js`
- features: clickable emoji buttons, persistent scores (localStorage), small sound cues, responsive layout, Play again & Reset score

Screenshot

If you want to include a screenshot, add `public/screenshot.png` and it will be available at `/screenshot.png`.

Troubleshooting

- If the page is blank or buttons don't work: open DevTools (F12) → Console and paste any errors here.
- Confirm the server log shows: `Server is running at http://localhost:3000`.
- Hard-refresh (Ctrl+F5) to clear cached JS/CSS.
- If `npm install` fails, paste the exact error output and I'll help.

Stopping the server

- Press Ctrl+C in the terminal where `node server.js` is running.

Next steps I can do for you

- Deploy a public demo (Replit/Glitch) and share a live URL
- Add a server-backed leaderboard or match history
- Add richer audio/visual effects or an animated GIF demo

Tell me which of the above you'd like and I'll implement it.
Files of interest

- `server.js` — Express server that serves static files from `public/`

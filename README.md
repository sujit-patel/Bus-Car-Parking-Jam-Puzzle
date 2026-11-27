# 🚌 Bus & Car Parking Jam Puzzle

A fun and engaging 2D Bus & Car Parking Jam Puzzle game built using **React.js, JavaScript, HTML5, and CSS**. Inspired by hypercasual parking puzzle games and mobile puzzle dynamics.

## 🌟 Features

- **Dynamic Parking Grid & Vehicles**:
  - Compact Cars (2 tiles, various colors)
  - Delivery Vans (2 tiles, utility box structure)
  - Long Buses (3 & 4 tiles, roof AC units, panoramic windshields)
  - Cargo Trucks (3 tiles, cab & corrugated trailer)
- **Satisfying Puzzle Mechanics**:
  - Vehicles move along their orientation.
  - Clear paths let vehicles drive smoothly out through the **⬆ EXIT ⬆** gate into the horizon.
  - Real bumper collision feedback: shake animations, horn sounds (`beep beep!`), and loss of hearts.
  - Guaranteed 100% solvable levels validated via BFS solver.
- **Game Progression & Assistance**:
  - **Level Progression**: 10 handcrafted levels including the famous *Reference Jam*.
  - **💡 HINT (50 Coins)**: Identifies and highlights the next vehicle ready to escape.
  - **↩ UNDO**: Returns cleared or moved vehicles back to their previous parking spots.
  - **3-Star Rating & Coin Rewards**: Win bonus coins based on remaining lives and efficiency.
- **Web Audio API**:
  - Procedurally synthesized vehicle engines, horns, collisions, hint chimes, and victory fanfare (zero external audio dependencies, 100% offline).

## 🚀 Direct Play & Publishing

- **Direct Web Publishing**: Deploy `index.html` and `assets/` directly to **GitHub Pages, Netlify, Vercel, or any static host**.
- **Single-File Play**: Double-click `standalone.html` in any browser for immediate offline play.

## 🛠️ Local Development

If you wish to modify the React source code:

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build
```

## 📜 Tech Stack

- React 18
- Vite
- Canvas Confetti
- Web Audio API
- Modern CSS (Flexbox, Grid, Animations, Responsive Mobile Layout)

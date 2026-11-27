import React from 'react';
import { sounds } from '../services/sound';

export default function Header({
  level,
  lives,
  maxLives = 3,
  coins,
  onAddCoins,
  onOpenLevelSelect,
  onRestart
}) {
  const levelNumStr = String(level).padStart(2, '0');

  return (
    <header className="game-header">
      {/* Level Badge button (clickable to open level select) */}
      <button
        className="header-pill level-pill"
        onClick={() => {
          sounds.playClick();
          onOpenLevelSelect();
        }}
        title="Choose Level"
      >
        <span className="level-label">LEVEL</span>
        <span className="level-number">{levelNumStr}</span>
      </button>

      {/* Lives / Hearts Pill */}
      <div className="header-pill lives-pill" title={`${lives} of ${maxLives} lives remaining`}>
        {Array.from({ length: maxLives }).map((_, idx) => {
          const isAlive = idx < lives;
          return (
            <span
              key={idx}
              className={`heart-icon ${isAlive ? 'heart-alive' : 'heart-empty'}`}
            >
              ❤️
            </span>
          );
        })}
      </div>

      {/* Coins Pill */}
      <div className="header-pill coins-pill">
        <span className="coin-icon">🪙</span>
        <span className="coins-amount">{coins}</span>
        <button
          className="add-coins-btn"
          onClick={() => {
            sounds.playCoin();
            onAddCoins(50);
          }}
          title="Free +50 Coins!"
        >
          +
        </button>
      </div>
    </header>
  );
}

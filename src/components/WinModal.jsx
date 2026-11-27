import React from 'react';
import { sounds } from '../services/sound';

export default function WinModal({
  level,
  stars,
  moves,
  coinsEarned,
  hasNextLevel,
  onNextLevel,
  onReplay,
  onLevelSelect
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card win-card animate-pop-in">
        <div className="win-header-banner">
          <h2 className="win-title">LEVEL COMPLETE!</h2>
          <span className="win-subtitle">Level {level} Cleared</span>
        </div>

        {/* 3 Star Rating Display */}
        <div className="stars-row">
          {[1, 2, 3].map((starIdx) => (
            <span
              key={starIdx}
              className={`star-symbol ${starIdx <= stars ? 'star-earned' : 'star-unearned'}`}
            >
              ⭐
            </span>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="win-stats-container">
          <div className="stat-item">
            <span className="stat-label">Moves</span>
            <span className="stat-val">{moves}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Rating</span>
            <span className="stat-val">{stars === 3 ? 'Perfect!' : stars === 2 ? 'Great!' : 'Good'}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Coins Won</span>
            <span className="stat-val coin-text">+{coinsEarned} 🪙</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="modal-actions-col">
          {hasNextLevel && (
            <button
              className="action-btn next-level-btn"
              onClick={() => {
                sounds.playClick();
                onNextLevel();
              }}
            >
              <span>NEXT LEVEL</span>
              <span className="btn-icon">➔</span>
            </button>
          )}

          <div className="action-btn-row">
            <button
              className="action-btn secondary-btn"
              onClick={() => {
                sounds.playClick();
                onReplay();
              }}
            >
              🔄 Replay
            </button>
            <button
              className="action-btn secondary-btn"
              onClick={() => {
                sounds.playClick();
                onLevelSelect();
              }}
            >
              📋 Levels
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

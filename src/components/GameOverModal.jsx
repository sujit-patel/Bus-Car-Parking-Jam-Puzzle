import React from 'react';
import { sounds } from '../services/sound';

export default function GameOverModal({
  level,
  coins,
  onRevive,
  onRestart,
  onLevelSelect,
  reviveCost = 50
}) {
  const canAffordRevive = coins >= reviveCost;

  return (
    <div className="modal-backdrop">
      <div className="modal-card game-over-card animate-pop-in">
        <div className="game-over-header">
          <div className="crash-icon">💥</div>
          <h2 className="game-over-title">OUT OF LIVES!</h2>
          <p className="game-over-msg">Too many fender benders in the parking lot.</p>
        </div>

        <div className="modal-actions-col">
          {/* Revive Button with coins */}
          <button
            className={`action-btn revive-btn ${!canAffordRevive ? 'btn-disabled' : ''}`}
            onClick={() => {
              if (canAffordRevive) {
                sounds.playClick();
                onRevive();
              } else {
                sounds.playBump();
              }
            }}
          >
            <span>Revive (+3 Lives)</span>
            <span className="revive-cost">🪙 {reviveCost}</span>
          </button>

          <button
            className="action-btn restart-action-btn"
            onClick={() => {
              sounds.playClick();
              onRestart();
            }}
          >
            🔄 Try Level Again
          </button>

          <button
            className="action-btn secondary-btn"
            onClick={() => {
              sounds.playClick();
              onLevelSelect();
            }}
          >
            📋 Select Level
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { sounds } from '../services/sound';
import { LEVELS } from '../services/levels';

export default function LevelSelectModal({
  currentLevel,
  unlockedLevel,
  levelStars,
  onSelectLevel,
  onClose
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card level-select-card animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-row">
          <h2 className="modal-title">Select Level</h2>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="level-grid-scroll">
          <div className="level-grid">
            {LEVELS.map((lvl) => {
              const isUnlocked = lvl.id <= unlockedLevel;
              const isCurrent = lvl.id === currentLevel;
              const stars = levelStars[lvl.id] || 0;

              return (
                <button
                  key={lvl.id}
                  className={`level-tile ${isUnlocked ? 'tile-unlocked' : 'tile-locked'} ${
                    isCurrent ? 'tile-active' : ''
                  }`}
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (isUnlocked) {
                      sounds.playClick();
                      onSelectLevel(lvl.id);
                      onClose();
                    }
                  }}
                >
                  <span className="lvl-num">{lvl.id}</span>
                  {isUnlocked ? (
                    <div className="tile-stars">
                      {'⭐'.repeat(stars)}
                    </div>
                  ) : (
                    <span className="lock-icon">🔒</span>
                  )}
                  <span className="lvl-name-mini">{lvl.difficulty}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

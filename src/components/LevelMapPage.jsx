import React from 'react';
import { sounds } from '../services/sound';
import { LEVELS } from '../services/levels';

const DISTRICTS = [
  {
    id: 1,
    title: 'Downtown Crossing',
    subtitle: 'Standard Commuter Lots',
    levels: [1, 2, 3],
    badgeColor: '#42a5f5'
  },
  {
    id: 2,
    title: 'Commercial Freight Depot',
    subtitle: 'Vans & Cargo Logistics',
    levels: [4, 5],
    badgeColor: '#66bb6a'
  },
  {
    id: 3,
    title: 'Central Bus Terminal',
    subtitle: 'Heavy Transit Coach Bays',
    levels: [6, 7, 8],
    badgeColor: '#ffa726'
  },
  {
    id: 4,
    title: 'Metropolitan Expressway',
    subtitle: 'Master Gridlock Challenges',
    levels: [9, 10],
    badgeColor: '#ef5350'
  }
];

export default function LevelMapPage({
  currentLevel,
  unlockedLevel,
  levelStars,
  onSelectLevel,
  onBackToPlay
}) {
  return (
    <div className="page-view level-map-page animate-pop-in">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">🗺️ City Campaign Level Map</h1>
          <p className="page-subtitle">Navigate through 4 city districts and master every parking jam</p>
        </div>
        <button className="action-btn back-btn" onClick={onBackToPlay}>
          🎮 Back to Game
        </button>
      </div>

      <div className="districts-container">
        {DISTRICTS.map((district) => (
          <div key={district.id} className="district-section-card">
            <div className="district-header">
              <span className="district-pill" style={{ background: district.badgeColor }}>
                District {district.id}
              </span>
              <div className="district-title-group">
                <h2 className="district-name">{district.title}</h2>
                <span className="district-desc">{district.subtitle}</span>
              </div>
            </div>

            <div className="district-levels-grid">
              {district.levels.map((lvlNum) => {
                const lvlData = LEVELS.find((l) => l.id === lvlNum);
                const isUnlocked = lvlNum <= unlockedLevel;
                const isCurrent = lvlNum === currentLevel;
                const stars = levelStars[lvlNum] || 0;

                return (
                  <button
                    key={lvlNum}
                    className={`level-map-node ${isUnlocked ? 'node-unlocked' : 'node-locked'} ${
                      isCurrent ? 'node-current' : ''
                    }`}
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (isUnlocked) {
                        sounds.playClick();
                        onSelectLevel(lvlNum);
                        onBackToPlay();
                      }
                    }}
                  >
                    <div className="node-number-badge">
                      {isUnlocked ? (
                        <span>{lvlNum}</span>
                      ) : (
                        <span className="node-lock">🔒</span>
                      )}
                    </div>

                    <div className="node-details">
                      <span className="node-title">{lvlData?.name || `Level ${lvlNum}`}</span>
                      <span className="node-diff">{lvlData?.difficulty || 'Medium'}</span>
                    </div>

                    {isUnlocked && (
                      <div className="node-stars-row">
                        {[1, 2, 3].map((s) => (
                          <span
                            key={s}
                            className={`star-mini ${s <= stars ? 'star-gold' : 'star-dim'}`}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

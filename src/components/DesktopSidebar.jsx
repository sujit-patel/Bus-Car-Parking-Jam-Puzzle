import React from 'react';
import { sounds } from '../services/sound';

export default function DesktopSidebar({
  currentLevel,
  vehiclesCount,
  totalVehicles,
  moves,
  lives,
  coins,
  onHint,
  onUndo,
  onRestart,
  onOpenLevelSelect,
  canUndo,
  hintCost = 50
}) {
  const clearedCount = totalVehicles - vehiclesCount;
  const progressPct = totalVehicles > 0 ? Math.round((clearedCount / totalVehicles) * 100) : 0;

  return (
    <aside className="desktop-hud-sidebar">
      {/* Level Mission Card */}
      <div className="hud-card mission-hud-card">
        <div className="hud-card-header">
          <span className="hud-badge">LEVEL {String(currentLevel.id).padStart(2, '0')}</span>
          <span className="hud-diff-pill">{currentLevel.difficulty}</span>
        </div>
        <h3 className="mission-title">{currentLevel.name}</h3>
        <p className="mission-subtitle">{currentLevel.subtitle}</p>

        {/* Progress Bar */}
        <div className="lot-progress-box">
          <div className="progress-labels">
            <span>Lot Clearance</span>
            <span className="pct-text">{progressPct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="progress-counter">
            <span>{clearedCount} of {totalVehicles} Vehicles Cleared</span>
          </div>
        </div>
      </div>

      {/* Live Driver Stats */}
      <div className="hud-card stats-hud-card">
        <h4 className="hud-section-title">Driver Telemetry</h4>
        <div className="hud-stats-grid">
          <div className="hud-stat-box">
            <span className="stat-icon">❤️</span>
            <div className="stat-meta">
              <span className="stat-label">Lives</span>
              <span className="stat-value">{lives} / 3</span>
            </div>
          </div>
          <div className="hud-stat-box">
            <span className="stat-icon">🔄</span>
            <div className="stat-meta">
              <span className="stat-label">Moves</span>
              <span className="stat-value">{moves}</span>
            </div>
          </div>
          <div className="hud-stat-box">
            <span className="stat-icon">🚗</span>
            <div className="stat-meta">
              <span className="stat-label">Remaining</span>
              <span className="stat-value">{vehiclesCount}</span>
            </div>
          </div>
          <div className="hud-stat-box">
            <span className="stat-icon">🪙</span>
            <div className="stat-meta">
              <span className="stat-label">Coins</span>
              <span className="stat-value">{coins}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Commands */}
      <div className="hud-card actions-hud-card">
        <h4 className="hud-section-title">Valet Tools</h4>
        <div className="hud-buttons-col">
          <button
            className={`hud-btn hud-hint-btn ${coins < hintCost ? 'btn-disabled' : ''}`}
            onClick={onHint}
          >
            <span className="btn-glyph">💡</span>
            <div className="btn-text-wrap">
              <span className="btn-main-text">Request Hint</span>
              <span className="btn-sub-text">Cost: {hintCost} 🪙</span>
            </div>
          </button>

          <button
            className={`hud-btn hud-undo-btn ${!canUndo ? 'btn-disabled' : ''}`}
            onClick={onUndo}
            disabled={!canUndo}
          >
            <span className="btn-glyph">↩</span>
            <div className="btn-text-wrap">
              <span className="btn-main-text">Undo Move</span>
              <span className="btn-sub-text">{canUndo ? 'Return car to bay' : 'No moves to undo'}</span>
            </div>
          </button>

          <button className="hud-btn hud-restart-btn" onClick={onRestart}>
            <span className="btn-glyph">🔄</span>
            <div className="btn-text-wrap">
              <span className="btn-main-text">Restart Level</span>
              <span className="btn-sub-text">Reset lot configuration</span>
            </div>
          </button>

          <button className="hud-btn hud-levels-btn" onClick={onOpenLevelSelect}>
            <span className="btn-glyph">📋</span>
            <div className="btn-text-wrap">
              <span className="btn-main-text">Select Level</span>
              <span className="btn-sub-text">Jump to any unlocked puzzle</span>
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
}

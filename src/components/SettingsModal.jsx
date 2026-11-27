import React from 'react';
import { sounds } from '../services/sound';

export default function SettingsModal({
  muted,
  onToggleMute,
  onClose,
  onOpenLevelSelect,
  onResetProgress
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card settings-card animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-row">
          <h2 className="modal-title">Settings</h2>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="settings-list">
          {/* Sound Mute Toggle */}
          <div className="settings-item">
            <span className="settings-item-label">
              {muted ? '🔇 Sound: Off' : '🔊 Sound: On'}
            </span>
            <button
              className={`toggle-switch ${!muted ? 'switch-on' : 'switch-off'}`}
              onClick={onToggleMute}
            >
              <span className="switch-thumb" />
            </button>
          </div>

          {/* How to play card */}
          <div className="how-to-play-box">
            <h3>🚗 How to Play</h3>
            <ul>
              <li><strong>Tap any vehicle</strong> to drive it in its facing direction.</li>
              <li>Vehicles can only move forward along their orientation.</li>
              <li>Clear the path so each vehicle can exit through the open roads and the <strong>EXIT</strong> gate!</li>
              <li>Avoid collisions with other cars and obstacles.</li>
              <li>Use <strong>💡 HINT</strong> when stuck or <strong>↩ UNDO</strong> to rethink a move!</li>
            </ul>
          </div>

          {/* Level Select Link */}
          <button
            className="action-btn secondary-btn"
            style={{ width: '100%', marginBottom: '10px' }}
            onClick={() => {
              sounds.playClick();
              onClose();
              onOpenLevelSelect();
            }}
          >
            📋 Choose Level
          </button>

          {/* Reset Progress */}
          <button
            className="text-btn danger-text"
            onClick={() => {
              if (window.confirm('Reset all completed levels and coins?')) {
                onResetProgress();
                onClose();
              }
            }}
          >
            Reset All Game Progress
          </button>
        </div>
      </div>
    </div>
  );
}

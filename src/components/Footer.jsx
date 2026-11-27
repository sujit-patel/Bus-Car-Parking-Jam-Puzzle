import React from 'react';

export default function Footer({ onSelectTab }) {
  return (
    <footer className="global-footer">
      <div className="footer-container">
        <div className="footer-left">
          <span className="footer-brand">🚌 Parking Jam 3D</span>
          <span className="footer-version">v2.0 (3D Edition)</span>
          <span className="footer-tagline">• 100% Client-Side Direct Publish Ready</span>
        </div>

        <div className="footer-center">
          <div className="keyboard-shortcuts">
            <span className="shortcut-item"><kbd>Click / Tap</kbd> Unpark</span>
            <span className="shortcut-item"><kbd>H</kbd> Hint (50🪙)</span>
            <span className="shortcut-item"><kbd>Z</kbd> Undo</span>
            <span className="shortcut-item"><kbd>R</kbd> Restart</span>
          </div>
        </div>

        <div className="footer-right">
          <button className="footer-link-btn" onClick={() => onSelectTab('guide')}>Rules & Strategy</button>
          <span className="footer-divider">|</span>
          <button className="footer-link-btn" onClick={() => onSelectTab('garage')}>3D Garage</button>
          <span className="footer-divider">|</span>
          <span className="footer-status-pill">● System Operational</span>
        </div>
      </div>
    </footer>
  );
}

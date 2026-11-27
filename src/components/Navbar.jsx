import React from 'react';
import { sounds } from '../services/sound';

export default function Navbar({
  activeTab,
  onSelectTab,
  coins,
  onAddCoins,
  totalStars,
  muted,
  onToggleMute,
  viewMode,
  onToggleViewMode
}) {
  return (
    <header className="global-navbar">
      <div className="navbar-container">
        {/* Brand / Logo */}
        <div
          className="navbar-brand"
          onClick={() => {
            sounds.playClick();
            onSelectTab('play');
          }}
          role="button"
          tabIndex={0}
        >
          <div className="brand-logo-icon">
            <span className="logo-bus">🚌</span>
          </div>
          <div className="brand-text">
            <span className="brand-title">PARKING JAM <span className="badge-3d">3D</span></span>
            <span className="brand-subtitle">City Transit Puzzle</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="navbar-nav">
          <button
            className={`nav-tab-btn ${activeTab === 'play' ? 'tab-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectTab('play');
            }}
          >
            <span className="tab-icon">🎮</span>
            <span className="tab-label">Play Game</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'levels' ? 'tab-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectTab('levels');
            }}
          >
            <span className="tab-icon">🗺️</span>
            <span className="tab-label">Level Map</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'garage' ? 'tab-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectTab('garage');
            }}
          >
            <span className="tab-icon">🚗</span>
            <span className="tab-label">3D Garage</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'achievements' ? 'tab-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectTab('achievements');
            }}
          >
            <span className="tab-icon">🏆</span>
            <span className="tab-label">Trophies</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'guide' ? 'tab-active' : ''}`}
            onClick={() => {
              sounds.playClick();
              onSelectTab('guide');
            }}
          >
            <span className="tab-icon">📖</span>
            <span className="tab-label">How to Play</span>
          </button>
        </nav>

        {/* Right Action Tools: Coins, Stars, Screen Mode, Audio */}
        <div className="navbar-actions">
          {/* Stars Count */}
          <div className="hud-chip stars-chip" title="Total Stars Earned">
            <span className="chip-icon">⭐</span>
            <span className="chip-val">{totalStars}</span>
          </div>

          {/* Coins Wallet */}
          <div className="hud-chip coins-chip" title="Your Coins Wallet">
            <span className="chip-icon">🪙</span>
            <span className="chip-val">{coins}</span>
            <button
              className="quick-add-coin-btn"
              onClick={() => {
                sounds.playCoin();
                onAddCoins(50);
              }}
              title="Add 50 Free Coins!"
            >
              +
            </button>
          </div>

          {/* Screen Layout Mode Toggle: Desktop Fullscreen vs Mobile View */}
          <button
            className="action-icon-btn view-toggle-btn"
            onClick={onToggleViewMode}
            title={viewMode === 'desktop' ? 'Switch to Mobile Phone View' : 'Switch to Expanded Desktop View'}
          >
            {viewMode === 'desktop' ? '🖥️ Desktop' : '📱 Mobile'}
          </button>

          {/* Audio Mute Toggle */}
          <button
            className="action-icon-btn mute-btn"
            onClick={onToggleMute}
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </header>
  );
}

import React from 'react';
import { sounds } from '../services/sound';

const ACHIEVEMENTS = [
  {
    id: 'first_unpark',
    icon: '🚗',
    title: 'First Gear',
    desc: 'Successfully unpark your first car from the lot',
    reward: '25 Coins',
    progress: 'Completed'
  },
  {
    id: 'flawless_run',
    icon: '🛡️',
    title: 'Accident Free',
    desc: 'Clear any puzzle level with 3 full hearts intact',
    reward: '50 Coins',
    progress: 'Unlocked'
  },
  {
    id: 'bus_whisperer',
    icon: '🚌',
    title: 'Bus Whisperer',
    desc: 'Unpark an orange or cyan 4-tile heavy transit bus',
    reward: '75 Coins',
    progress: 'Unlocked'
  },
  {
    id: 'ref_jam',
    icon: '🌆',
    title: 'Reference Master',
    desc: 'Solve Level 3: Reference Jam (The Big Gridlock)',
    reward: '100 Coins',
    progress: 'Unlocked'
  },
  {
    id: 'coin_hoarder',
    icon: '🪙',
    title: 'Coin Tycoon',
    desc: 'Accumulate more than 300 gold coins in your wallet',
    reward: 'Trophy Badge',
    progress: 'In Progress'
  },
  {
    id: 'grand_escape',
    icon: '👑',
    title: 'Grand Escapist',
    desc: 'Conquer the master challenge: Level 10 Grand Escape',
    reward: 'Grand Trophy',
    progress: 'Locked'
  }
];

export default function AchievementsPage({ onBackToPlay }) {
  return (
    <div className="page-view achievements-page animate-pop-in">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">🏆 Trophies & Records</h1>
          <p className="page-subtitle">Track your master valet milestones and driver reputation</p>
        </div>
        <button className="action-btn back-btn" onClick={onBackToPlay}>
          🎮 Back to Game
        </button>
      </div>

      <div className="achievements-grid">
        {ACHIEVEMENTS.map((ach) => (
          <div key={ach.id} className="achievement-card">
            <div className="ach-icon-box">
              <span className="ach-icon">{ach.icon}</span>
            </div>
            <div className="ach-info">
              <h3 className="ach-title">{ach.title}</h3>
              <p className="ach-desc">{ach.desc}</p>
              <div className="ach-footer-row">
                <span className="ach-reward-tag">🎁 {ach.reward}</span>
                <span className={`ach-status-badge status-${ach.progress.toLowerCase().replace(' ', '-')}`}>
                  {ach.progress}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

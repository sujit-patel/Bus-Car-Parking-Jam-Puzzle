import React from 'react';

export default function CityBackdrop() {
  return (
    <div className="city-backdrop">
      {/* Sky & Sunset Glow */}
      <div className="sky-gradient">
        {/* Sun on horizon */}
        <div className="sun-disk" />
      </div>

      {/* Distant City Skyline */}
      <svg className="skyline-svg" viewBox="0 0 400 130" preserveAspectRatio="none">
        {/* Distant building silhouettes */}
        <g fill="#c9b0cf" opacity="0.65">
          <rect x="10" y="45" width="22" height="85" rx="1" />
          <rect x="36" y="30" width="28" height="100" rx="1" />
          <rect x="70" y="50" width="20" height="80" rx="1" />
          <rect x="135" y="40" width="30" height="90" rx="1" />
          <rect x="235" y="48" width="24" height="82" rx="1" />
          <rect x="310" y="32" width="26" height="98" rx="1" />
          <rect x="340" y="52" width="22" height="78" rx="1" />
          <rect x="366" y="38" width="24" height="92" rx="1" />
        </g>

        {/* Mid-distance towers with windows */}
        <g fill="#9b85aa">
          <rect x="2" y="60" width="30" height="70" rx="2" />
          <rect x="94" y="35" width="34" height="95" rx="2" />
          {/* Windows on mid tower */}
          <rect x="98" y="42" width="5" height="7" fill="#fce4a6" opacity="0.8" />
          <rect x="108" y="42" width="5" height="7" fill="#fce4a6" opacity="0.8" />
          <rect x="118" y="42" width="5" height="7" fill="#fce4a6" opacity="0.8" />
          <rect x="98" y="55" width="5" height="7" fill="#fce4a6" opacity="0.8" />
          <rect x="108" y="55" width="5" height="7" fill="#fce4a6" opacity="0.8" />
          <rect x="118" y="55" width="5" height="7" fill="#fce4a6" opacity="0.8" />

          {/* Right skyscraper with spire */}
          <rect x="270" y="24" width="36" height="106" rx="2" fill="#8f779e" />
          <line x1="288" y1="12" x2="288" y2="24" stroke="#8f779e" strokeWidth="2" />
          <circle cx="288" cy="11" r="2" fill="#ff4d4d" />
          {/* Windows */}
          <rect x="275" y="32" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="286" y="32" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="296" y="32" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="275" y="45" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="286" y="45" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="296" y="45" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="275" y="58" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="286" y="58" width="6" height="6" fill="#fce4a6" opacity="0.9" />
          <rect x="296" y="58" width="6" height="6" fill="#fce4a6" opacity="0.9" />
        </g>
      </svg>

      {/* Helipad Building on left & Trees */}
      <div className="helipad-tower">
        <div className="helipad-roof">
          <div className="helipad-circle">
            <span className="helipad-letter">H</span>
          </div>
          {/* Windsock */}
          <div className="windsock-pole">
            <div className="windsock-cone" />
          </div>
        </div>
      </div>

      {/* Highway leading to the horizon with central perspective */}
      <div className="horizon-road">
        <div className="road-vanishing-lines" />
      </div>

      {/* Decorative roadside trees */}
      <div className="horizon-tree tree-left" />
      <div className="horizon-tree tree-right" />
    </div>
  );
}

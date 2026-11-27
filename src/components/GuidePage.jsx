import React from 'react';

export default function GuidePage({ onBackToPlay }) {
  return (
    <div className="page-view guide-page animate-pop-in">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">📖 Rules & Driver Strategy Guide</h1>
          <p className="page-subtitle">Master the laws of the lot and clear every congested intersection</p>
        </div>
        <button className="action-btn back-btn" onClick={onBackToPlay}>
          🎮 Back to Game
        </button>
      </div>

      <div className="guide-sections-grid">
        {/* Rule 1 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">01</span>
            <h3 className="guide-card-title">Vehicle Axes & Orientation</h3>
          </div>
          <p className="guide-card-p">
            Every vehicle moves strictly along its parking axis. Horizontal cars slide <strong>Left ↔ Right</strong>, while vertical cars and buses move <strong>Up ↕ Down</strong>. Check the white compass arrow on each vehicle's roof to know its forward drive direction.
          </p>
        </div>

        {/* Rule 2 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">02</span>
            <h3 className="guide-card-title">Clear Path to the EXIT</h3>
          </div>
          <p className="guide-card-p">
            Vehicles can only escape when their path forward is 100% free of other vehicles. Once a car reaches the open lane or the green <strong>⬆ EXIT ⬆</strong> portal, it accelerates into the sunset road automatically!
          </p>
        </div>

        {/* Rule 3 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">03</span>
            <h3 className="guide-card-title">Collisions & Heart Penalty</h3>
          </div>
          <p className="guide-card-p">
            Attempting to drive through another vehicle triggers a bumper collision: horns sound (`beep beep!`), the car recoils with a `BUMP!` spark, and you lose <strong>1 Heart</strong>. Protect your 3 hearts to achieve 3-star ratings!
          </p>
        </div>

        {/* Rule 4 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">04</span>
            <h3 className="guide-card-title">Tactical Domino Unparking</h3>
          </div>
          <p className="guide-card-p">
            Every level is a logical puzzle chain. Look for the one or two vehicles on the outer aisles that have an unobstructed escape path. Unparking them frees up empty stalls for larger delivery vans and buses!
          </p>
        </div>

        {/* Rule 5 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">05</span>
            <h3 className="guide-card-title">Hints & Undos</h3>
          </div>
          <p className="guide-card-p">
            Stuck on a tricky gridlock? Tap the <strong>💡 HINT</strong> button (50 coins) to instantly highlight a vehicle that is ready to unpark with a pulsing golden beacon. Made a mistake? Tap <strong>↩ UNDO</strong> to restore the previous vehicle back into position!
          </p>
        </div>

        {/* Rule 6 */}
        <div className="guide-card">
          <div className="guide-card-header">
            <span className="guide-step-num">06</span>
            <h3 className="guide-card-title">Controls & Keyboard Shortcuts</h3>
          </div>
          <p className="guide-card-p">
            Use your mouse or touchscreen to tap any car. You can also drag vehicles forward along their track. On desktop: press <kbd>H</kbd> for Hint, <kbd>Z</kbd> for Undo, and <kbd>R</kbd> to Restart.
          </p>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import Vehicle from './Vehicle';

export default function ParkingLot({
  gridConfig,
  vehicles,
  hintedVehicleId,
  collidingVehicleId,
  exitingVehicleId,
  onVehicleClick,
  onVehicleSlide
}) {
  const { rows, cols, exitCol = 2, exitWidth = 1 } = gridConfig;

  // We compute cell size based on grid cols to fill the parking area
  // In CSS, container has defined dimensions or ratio
  // We'll use CSS custom property or standard sizing
  const cellSize = 56; // Standard base cell size in px, scaled via CSS
  const lotWidth = cols * cellSize;
  const lotHeight = rows * cellSize;

  return (
    <div className="parking-lot-container">
      {/* Overhead EXIT Sign Portal */}
      <div className="exit-portal-wrapper">
        <div
          className="exit-portal-structure"
          style={{
            left: `${exitCol * cellSize + (exitWidth * cellSize) / 2}px`
          }}
        >
          <div className="exit-sign-board">
            <span className="exit-sign-arrow">⬆</span>
            <span className="exit-sign-text">EXIT</span>
            <span className="exit-sign-arrow">⬆</span>
          </div>
          <div className="exit-sign-pillars">
            <div className="exit-pillar pillar-left" />
            <div className="exit-pillar pillar-right" />
          </div>
        </div>

        {/* Decorative Planters flanking the exit portal */}
        <div className="exit-planter planter-left">
          <div className="planter-box">
            <div className="planter-bush" />
          </div>
        </div>
        <div className="exit-planter planter-right">
          <div className="planter-box">
            <div className="planter-bush" />
          </div>
        </div>
      </div>

      {/* Main Parking Enclosure Wall */}
      <div
        className="parking-board"
        style={{
          width: `${lotWidth}px`,
          height: `${lotHeight}px`
        }}
      >
        {/* Asphalt Background & Grid Markings */}
        <div className="asphalt-surface">
          {/* Exit lane road chevrons */}
          <div
            className="exit-lane-markings"
            style={{
              left: `${exitCol * cellSize}px`,
              width: `${exitWidth * cellSize}px`,
              height: `${cellSize * 2.5}px`
            }}
          >
            <div className="chevron-arrow chevron-1">»</div>
            <div className="chevron-arrow chevron-2">»</div>
            <div className="chevron-arrow chevron-3">»</div>
          </div>

          {/* Parking Bay Divider Lines */}
          <svg
            className="parking-lines-svg"
            width={lotWidth}
            height={lotHeight}
          >
            {/* Draw parking bay dividers */}
            {Array.from({ length: rows + 1 }).map((_, r) => (
              <line
                key={`h-${r}`}
                x1={0}
                y1={r * cellSize}
                x2={lotWidth}
                y2={r * cellSize}
                stroke="#546e7a"
                strokeWidth="1.5"
                strokeDasharray="6 4"
                opacity="0.45"
              />
            ))}
            {Array.from({ length: cols + 1 }).map((_, c) => (
              <line
                key={`v-${c}`}
                x1={c * cellSize}
                y1={0}
                x2={c * cellSize}
                y2={lotHeight}
                stroke="#ffffff"
                strokeWidth="2"
                opacity={c === exitCol || c === exitCol + exitWidth ? '0.85' : '0.4'}
              />
            ))}
          </svg>

          {/* Traffic Cones along walls / key points */}
          <div className="traffic-cone cone-top-left" style={{ left: 8, top: 8 }} />
          <div className="traffic-cone cone-top-right" style={{ right: 8, top: 8 }} />
          <div className="traffic-cone cone-mid-right" style={{ right: 8, top: cellSize * 2 }} />

          {/* Render Vehicles */}
          {vehicles.map((v) => (
            <Vehicle
              key={v.id}
              vehicle={v}
              cellSize={cellSize}
              isHinted={v.id === hintedVehicleId}
              isColliding={v.id === collidingVehicleId}
              isExiting={v.id === exitingVehicleId}
              onClick={onVehicleClick}
              onSlide={onVehicleSlide}
            />
          ))}
        </div>
      </div>

      {/* Bottom Sidewalk & Planters */}
      <div className="parking-bottom-curb">
        <div className="curb-planter">
          <div className="planter-box">
            <div className="planter-bush" />
          </div>
        </div>
        <div className="road-cross-line" />
        <div className="curb-planter">
          <div className="planter-box">
            <div className="planter-bush" />
          </div>
        </div>
      </div>
    </div>
  );
}

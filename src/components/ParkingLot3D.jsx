import React from 'react';
import Vehicle3D from './Vehicle3D';

export default function ParkingLot3D({
  gridConfig,
  vehicles,
  hintedVehicleId,
  collidingVehicleId,
  exitingVehicleId,
  onVehicleClick,
  onVehicleSlide
}) {
  const { rows, cols, exitCol = 2, exitWidth = 1 } = gridConfig;

  // Adaptive cell sizing: 60px default base
  const cellSize = 62;
  const lotWidth = cols * cellSize;
  const lotHeight = rows * cellSize;

  return (
    <div className="parking-lot-3d-wrapper">
      {/* 3D Isometric Scene Viewport */}
      <div className="isometric-stage">
        {/* 3D EXIT Highway Overhead Arch Structure */}
        <div className="exit-arch-3d-wrapper">
          <div
            className="exit-arch-3d"
            style={{
              left: `${exitCol * cellSize + (exitWidth * cellSize) / 2}px`
            }}
          >
            {/* Green Reflective Highway Sign with Neon Glow */}
            <div className="exit-sign-3d">
              <span className="sign-arrow-3d">⬆</span>
              <span className="sign-text-3d">EXIT</span>
              <span className="sign-arrow-3d">⬆</span>
            </div>

            {/* Heavy Concrete Support Pillars */}
            <div className="arch-pillars-row">
              <div className="pillar-3d pillar-l" />
              <div className="pillar-3d pillar-r" />
            </div>
          </div>

          {/* 3D Planters Flanking Exit */}
          <div className="planter-3d planter-exit-l">
            <div className="planter-pot-3d">
              <div className="shrub-foliage-3d" />
            </div>
          </div>
          <div className="planter-3d planter-exit-r">
            <div className="planter-pot-3d">
              <div className="shrub-foliage-3d" />
            </div>
          </div>
        </div>

        {/* 3D Ground Retaining Wall & Parking Basin */}
        <div
          className="parking-lot-3d-basin"
          style={{
            width: `${lotWidth + 24}px`,
            height: `${lotHeight + 24}px`
          }}
        >
          {/* Concrete Top Bevel Curb */}
          <div className="concrete-curb-rim">
            {/* Dark Asphalt Arena Surface */}
            <div
              className="asphalt-surface-3d"
              style={{
                width: `${lotWidth}px`,
                height: `${lotHeight}px`
              }}
            >
              {/* Exit Corridor Chevron Markings */}
              <div
                className="exit-lane-chevrons-3d"
                style={{
                  left: `${exitCol * cellSize}px`,
                  width: `${exitWidth * cellSize}px`,
                  height: `${cellSize * 2.8}px`
                }}
              >
                <div className="chevron-3d chevron-anim-1">▲</div>
                <div className="chevron-3d chevron-anim-2">▲</div>
                <div className="chevron-3d chevron-anim-3">▲</div>
              </div>

              {/* White Parking Bay Stalls Grid Lines */}
              <svg
                className="parking-grid-svg-3d"
                width={lotWidth}
                height={lotHeight}
              >
                {/* Horizontal stall dividers */}
                {Array.from({ length: rows + 1 }).map((_, r) => (
                  <line
                    key={`h-${r}`}
                    x1={0}
                    y1={r * cellSize}
                    x2={lotWidth}
                    y2={r * cellSize}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="8 6"
                    opacity="0.35"
                  />
                ))}
                {/* Vertical stall dividers */}
                {Array.from({ length: cols + 1 }).map((_, c) => (
                  <line
                    key={`v-${c}`}
                    x1={c * cellSize}
                    y1={0}
                    x2={c * cellSize}
                    y2={lotHeight}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    opacity={c === exitCol || c === exitCol + exitWidth ? '0.9' : '0.45'}
                  />
                ))}
              </svg>

              {/* 3D Traffic Cones with White Reflective Bands */}
              <div className="traffic-cone-3d" style={{ left: 10, top: 10 }}>
                <div className="cone-point-3d" />
                <div className="cone-base-3d" />
              </div>
              <div className="traffic-cone-3d" style={{ right: 10, top: 10 }}>
                <div className="cone-point-3d" />
                <div className="cone-base-3d" />
              </div>
              <div className="traffic-cone-3d" style={{ right: 10, top: cellSize * 2.2 }}>
                <div className="cone-point-3d" />
                <div className="cone-base-3d" />
              </div>

              {/* Render 3D Vehicles */}
              {vehicles.map((v) => (
                <Vehicle3D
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
        </div>

        {/* 3D Bottom Curb with Sidewalk Planters & Road Lines */}
        <div className="parking-lot-bottom-sidewalk">
          <div className="planter-3d">
            <div className="planter-pot-3d">
              <div className="shrub-foliage-3d" />
            </div>
          </div>
          <div className="yellow-curb-divider" />
          <div className="planter-3d">
            <div className="planter-pot-3d">
              <div className="shrub-foliage-3d" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

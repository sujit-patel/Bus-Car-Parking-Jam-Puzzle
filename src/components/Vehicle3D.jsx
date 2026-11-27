import React, { useRef, useState } from 'react';

// Color themes with 3D lighting gradients (top, side, front, shadow)
const THEMES_3D = {
  red: {
    top: 'linear-gradient(135deg, #ef5350 0%, #e53935 60%, #c62828 100%)',
    side: 'linear-gradient(180deg, #c62828 0%, #b71c1c 100%)',
    front: '#d32f2f',
    glass: 'linear-gradient(135deg, #e0f7fa 0%, #80deea 60%, #00838f 100%)',
    roofAccent: '#ff7961',
    shadow: 'rgba(0,0,0,0.45)'
  },
  yellow: {
    top: 'linear-gradient(135deg, #fff176 0%, #fbc02d 60%, #f57f17 100%)',
    side: 'linear-gradient(180deg, #f57f17 0%, #e65100 100%)',
    front: '#fbc02d',
    glass: 'linear-gradient(135deg, #ffffff 0%, #b2ebf2 60%, #0097a7 100%)',
    roofAccent: '#ffff8b',
    shadow: 'rgba(0,0,0,0.45)'
  },
  purple: {
    top: 'linear-gradient(135deg, #ba68c8 0%, #8e24aa 60%, #6a1b9a 100%)',
    side: 'linear-gradient(180deg, #6a1b9a 0%, #4a148c 100%)',
    front: '#7b1fa2',
    glass: 'linear-gradient(135deg, #ede7f6 0%, #b39ddb 60%, #512da8 100%)',
    roofAccent: '#d05ce3',
    shadow: 'rgba(0,0,0,0.45)'
  },
  green: {
    top: 'linear-gradient(135deg, #81c784 0%, #43a047 60%, #2e7d32 100%)',
    side: 'linear-gradient(180deg, #2e7d32 0%, #1b5e20 100%)',
    front: '#388e3c',
    glass: 'linear-gradient(135deg, #e8f5e9 0%, #a5d6a7 60%, #2e7d32 100%)',
    roofAccent: '#a5d6a7',
    shadow: 'rgba(0,0,0,0.45)'
  },
  blue: {
    top: 'linear-gradient(135deg, #64b5f6 0%, #1e88e5 60%, #1565c0 100%)',
    side: 'linear-gradient(180deg, #1565c0 0%, #0d47a1 100%)',
    front: '#1976d2',
    glass: 'linear-gradient(135deg, #e1f5fe 0%, #81d4fa 60%, #0277bd 100%)',
    roofAccent: '#90caf9',
    shadow: 'rgba(0,0,0,0.45)'
  },
  pink: {
    top: 'linear-gradient(135deg, #f06292 0%, #d81b60 60%, #ad1457 100%)',
    side: 'linear-gradient(180deg, #ad1457 0%, #880e4f 100%)',
    front: '#c2185b',
    glass: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 60%, #ad1457 100%)',
    roofAccent: '#f48fb1',
    shadow: 'rgba(0,0,0,0.45)'
  },
  cyan: {
    top: 'linear-gradient(135deg, #4dd0e1 0%, #00acc1 60%, #00838f 100%)',
    side: 'linear-gradient(180deg, #00838f 0%, #006064 100%)',
    front: '#0097a7',
    glass: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 60%, #006064 100%)',
    roofAccent: '#80deea',
    shadow: 'rgba(0,0,0,0.45)'
  },
  orange: {
    top: 'linear-gradient(135deg, #ffb74d 0%, #fb8c00 60%, #e65100 100%)',
    side: 'linear-gradient(180deg, #e65100 0%, #bf360c 100%)',
    front: '#f57c00',
    glass: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 60%, #e65100 100%)',
    roofAccent: '#ffd54f',
    shadow: 'rgba(0,0,0,0.45)'
  },
  white: {
    top: 'linear-gradient(135deg, #ffffff 0%, #eceff1 60%, #cfd8dc 100%)',
    side: 'linear-gradient(180deg, #cfd8dc 0%, #90a4ae 100%)',
    front: '#b0bec5',
    glass: 'linear-gradient(135deg, #eceff1 0%, #b0bec5 60%, #546e7a 100%)',
    roofAccent: '#ffffff',
    shadow: 'rgba(0,0,0,0.4)'
  }
};

export default function Vehicle3D({
  vehicle,
  cellSize,
  isHinted,
  isColliding,
  isExiting,
  onClick,
  onSlide
}) {
  const { id, type, color, row, col, orientation, direction, length, name } = vehicle;
  const isHorizontal = orientation === 'horizontal';
  const theme = THEMES_3D[color] || THEMES_3D.blue;

  // Drag interaction states
  const startPosRef = useRef(null);
  const [dragDelta, setDragDelta] = useState(0);

  // Position and dimensions
  const baseLeft = col * cellSize;
  const baseTop = row * cellSize;
  const width = isHorizontal ? length * cellSize : cellSize;
  const height = isHorizontal ? cellSize : length * cellSize;

  // Apply drag offset
  const left = baseLeft + (isHorizontal ? dragDelta : 0);
  const top = baseTop + (!isHorizontal ? dragDelta : 0);

  // Rotation in degrees
  let rotationDeg = 0;
  if (direction === 'up') rotationDeg = 0;
  else if (direction === 'down') rotationDeg = 180;
  else if (direction === 'left') rotationDeg = 270;
  else if (direction === 'right') rotationDeg = 90;

  // Drag & Tap handlers
  const handlePointerDown = (e) => {
    e.stopPropagation();
    startPosRef.current = {
      x: e.clientX || (e.touches && e.touches[0].clientX),
      y: e.clientY || (e.touches && e.touches[0].clientY)
    };
  };

  const handlePointerMove = (e) => {
    if (!startPosRef.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    const dx = clientX - startPosRef.current.x;
    const dy = clientY - startPosRef.current.y;

    if (isHorizontal) {
      setDragDelta(Math.max(-cellSize * 0.45, Math.min(cellSize * 0.45, dx)));
    } else {
      setDragDelta(Math.max(-cellSize * 0.45, Math.min(cellSize * 0.45, dy)));
    }
  };

  const handlePointerUp = (e) => {
    if (!startPosRef.current) return;
    const clientX = e.clientX || (e.changedTouches && e.changedTouches[0].clientX);
    const clientY = e.clientY || (e.changedTouches && e.changedTouches[0].clientY);
    const dx = clientX - startPosRef.current.x;
    const dy = clientY - startPosRef.current.y;

    startPosRef.current = null;
    setDragDelta(0);

    const threshold = 16;
    const isDrag = Math.abs(dx) > threshold || Math.abs(dy) > threshold;

    if (isDrag) {
      if (isHorizontal && Math.abs(dx) > Math.abs(dy)) {
        const dragDir = dx > 0 ? 'right' : 'left';
        if (dragDir === direction) onClick(vehicle);
        else if (onSlide) onSlide(vehicle, dragDir);
      } else if (!isHorizontal && Math.abs(dy) > Math.abs(dx)) {
        const dragDir = dy > 0 ? 'down' : 'up';
        if (dragDir === direction) onClick(vehicle);
        else if (onSlide) onSlide(vehicle, dragDir);
      }
    } else {
      onClick(vehicle);
    }
  };

  return (
    <div
      className={`vehicle-3d-anchor ${isHinted ? 'is-hinted-3d' : ''} ${
        isColliding ? 'is-colliding-3d' : ''
      } ${isExiting ? 'is-exiting-3d' : ''}`}
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="button"
      tabIndex={0}
      title={`${name} (Facing ${direction}) - Tap to unpark`}
    >
      {/* 3D Drop Shadow on Asphalt */}
      <div className="vehicle-3d-shadow" />

      {/* Volumetric 3D Vehicle Mesh */}
      <div
        className="vehicle-3d-body"
        style={{
          transform: `rotate(${rotationDeg}deg)`
        }}
      >
        {/* Render 3D Model by Type */}
        {render3DModel(type, width, height, theme, length, isHorizontal)}

        {/* 3D Headlight Beams */}
        <div className="headlight-beam beam-left" />
        <div className="headlight-beam beam-right" />

        {/* Dynamic 3D Roof Compass Arrow */}
        <div className="roof-direction-arrow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
            <path d="M12 3l-6 7h4v11h4V10h4z" />
          </svg>
        </div>

        {/* Hint 3D Floating Beacon */}
        {isHinted && (
          <div className="hint-beacon-3d">
            <div className="beacon-gem">💎</div>
            <div className="beacon-ring-3d" />
          </div>
        )}

        {/* 3D Collision Spark Flash */}
        {isColliding && (
          <div className="collision-spark-3d">
            <span className="spark-blast">💥</span>
            <span className="spark-label">BUMP!</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Render true 3D vehicle geometry (Bus, Van, Truck, Sedan)
function render3DModel(type, width, height, theme, length, isHorizontal) {
  // Base coordinate dimensions before rotation
  const w = isHorizontal ? height - 6 : width - 6;
  const h = isHorizontal ? width - 6 : height - 6;

  if (type === 'bus') {
    // 3D BUS (Like cyan and orange buses in reference)
    return (
      <div className="mesh-3d mesh-bus" style={{ width: `${w}px`, height: `${h}px` }}>
        {/* Wheels 3D */}
        <div className="wheel-3d wheel-fl" />
        <div className="wheel-3d wheel-fr" />
        <div className="wheel-3d wheel-rl" />
        <div className="wheel-3d wheel-rr" />

        {/* Bus Lower Chassis */}
        <div className="chassis-3d" style={{ background: theme.side }} />

        {/* Bus Upper Body / Roof */}
        <div
          className="roof-3d bus-roof"
          style={{ background: theme.top, borderTop: `2px solid ${theme.roofAccent}` }}
        >
          {/* Panoramic Windshield */}
          <div className="windshield-3d bus-windshield" style={{ background: theme.glass }}>
            <div className="windshield-glare" />
          </div>

          {/* Dual 3D Roof Air Conditioner Vents */}
          <div className="roof-vent-3d vent-front">
            <div className="vent-slits" />
          </div>
          <div className="roof-vent-3d vent-rear">
            <div className="vent-slits" />
          </div>

          {/* Passenger Windows Stripe along sides */}
          <div className="bus-side-windows windows-left" />
          <div className="bus-side-windows windows-right" />

          {/* Rear Window */}
          <div className="rear-window-3d" style={{ background: '#263238' }} />

          {/* Front Headlights & Taillights */}
          <div className="headlight-bulb bulb-left" />
          <div className="headlight-bulb bulb-right" />
          <div className="taillight-bulb tail-left" />
          <div className="taillight-bulb tail-right" />
        </div>
      </div>
    );
  }

  if (type === 'van') {
    // 3D DELIVERY VAN (White cargo van in reference)
    return (
      <div className="mesh-3d mesh-van" style={{ width: `${w}px`, height: `${h}px` }}>
        {/* Wheels */}
        <div className="wheel-3d wheel-fl" />
        <div className="wheel-3d wheel-fr" />
        <div className="wheel-3d wheel-rl" />
        <div className="wheel-3d wheel-rr" />

        <div className="chassis-3d" style={{ background: theme.side }} />

        <div className="roof-3d van-roof" style={{ background: theme.top }}>
          {/* Driver Cab */}
          <div className="van-cab">
            <div className="windshield-3d van-windshield" style={{ background: theme.glass }}>
              <div className="windshield-glare" />
            </div>
            <div className="cab-side-window win-l" />
            <div className="cab-side-window win-r" />
          </div>

          {/* Cargo Container Box */}
          <div className="van-cargo-box">
            <div className="cargo-top-ridge" />
            <div className="cargo-rear-doors">
              <div className="door-split" />
            </div>
          </div>

          <div className="headlight-bulb bulb-left" />
          <div className="headlight-bulb bulb-right" />
          <div className="taillight-bulb tail-left" />
          <div className="taillight-bulb tail-right" />
        </div>
      </div>
    );
  }

  if (type === 'truck') {
    // 3D CARGO TRUCK
    return (
      <div className="mesh-3d mesh-truck" style={{ width: `${w}px`, height: `${h}px` }}>
        <div className="wheel-3d wheel-fl" />
        <div className="wheel-3d wheel-fr" />
        <div className="wheel-3d wheel-rl" />
        <div className="wheel-3d wheel-rr" />

        <div className="chassis-3d" style={{ background: theme.side }} />

        <div className="roof-3d truck-roof" style={{ background: theme.top }}>
          {/* Cab */}
          <div className="truck-cab">
            <div className="windshield-3d" style={{ background: theme.glass }}>
              <div className="windshield-glare" />
            </div>
          </div>

          {/* Heavy Cargo Bed */}
          <div className="truck-cargo-bed">
            <div className="bed-rib bed-rib-1" />
            <div className="bed-rib bed-rib-2" />
            <div className="bed-rib bed-rib-3" />
          </div>

          <div className="headlight-bulb bulb-left" />
          <div className="headlight-bulb bulb-right" />
          <div className="taillight-bulb tail-left" />
          <div className="taillight-bulb tail-right" />
        </div>
      </div>
    );
  }

  // DEFAULT: 3D SEDAN / CAR
  return (
    <div className="mesh-3d mesh-car" style={{ width: `${w}px`, height: `${h}px` }}>
      {/* 4 3D Wheels with hubcaps */}
      <div className="wheel-3d wheel-fl" />
      <div className="wheel-3d wheel-fr" />
      <div className="wheel-3d wheel-rl" />
      <div className="wheel-3d wheel-rr" />

      {/* Lower chassis / door skirts */}
      <div className="chassis-3d" style={{ background: theme.side }} />

      {/* Aerodynamic 3D Body & Cabin */}
      <div
        className="roof-3d car-roof"
        style={{
          background: theme.top,
          boxShadow: `inset 0 2px 4px ${theme.roofAccent}`
        }}
      >
        {/* Front Hood with Crease */}
        <div className="car-hood">
          <div className="hood-crease" />
        </div>

        {/* Front Windshield */}
        <div className="windshield-3d car-windshield" style={{ background: theme.glass }}>
          <div className="windshield-glare" />
        </div>

        {/* Roof Cabin Sunroof */}
        <div className="car-sunroof" />

        {/* Rear Windshield */}
        <div className="windshield-3d car-rear-glass" style={{ background: theme.glass }} />

        {/* Headlights and Taillights */}
        <div className="headlight-bulb bulb-left" />
        <div className="headlight-bulb bulb-right" />
        <div className="taillight-bulb tail-left" />
        <div className="taillight-bulb tail-right" />
      </div>
    </div>
  );
}

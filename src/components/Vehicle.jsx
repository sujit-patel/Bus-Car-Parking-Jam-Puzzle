import React, { useRef, useState } from 'react';

// Color palette mapping for vehicles
const COLOR_MAP = {
  red: { body: '#e53935', dark: '#c62828', glass: '#b2ebf2', highlight: '#ef5350' },
  yellow: { body: '#fbc02d', dark: '#f57f17', glass: '#e0f7fa', highlight: '#fdd835' },
  purple: { body: '#8e24aa', dark: '#6a1b9a', glass: '#ede7f6', highlight: '#ab47bc' },
  green: { body: '#43a047', dark: '#2e7d32', glass: '#e8f5e9', highlight: '#66bb6a' },
  blue: { body: '#1e88e5', dark: '#1565c0', glass: '#e1f5fe', highlight: '#42a5f5' },
  pink: { body: '#d81b60', dark: '#ad1457', glass: '#fce4ec', highlight: '#ec407a' },
  cyan: { body: '#00acc1', dark: '#00838f', glass: '#e0f7fa', highlight: '#26c6da' },
  orange: { body: '#fb8c00', dark: '#e65100', glass: '#fff3e0', highlight: '#ffa726' },
  white: { body: '#eceff1', dark: '#b0bec5', glass: '#cfd8dc', highlight: '#ffffff' }
};

export default function Vehicle({
  vehicle,
  cellSize,
  isHinted,
  isColliding,
  isExiting,
  onClick,
  onSlide
}) {
  const { id, type, color, row, col, orientation, direction, length } = vehicle;
  const isHorizontal = orientation === 'horizontal';
  const cTheme = COLOR_MAP[color] || COLOR_MAP.blue;

  // Drag interaction states
  const startPosRef = useRef(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Compute position and dimensions in px
  const left = col * cellSize + (isHorizontal ? dragOffset.x : 0);
  const top = row * cellSize + (!isHorizontal ? dragOffset.y : 0);
  const width = isHorizontal ? length * cellSize : cellSize;
  const height = isHorizontal ? cellSize : length * cellSize;

  // Rotation based on facing direction
  let rotationDeg = 0;
  if (direction === 'up') rotationDeg = 0;
  else if (direction === 'down') rotationDeg = 180;
  else if (direction === 'left') rotationDeg = 270;
  else if (direction === 'right') rotationDeg = 90;

  // Drag handling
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
      // Allow minor drag preview along horizontal axis
      const clampedDx = Math.max(-cellSize * 0.4, Math.min(cellSize * 0.4, dx));
      setDragOffset({ x: clampedDx, y: 0 });
    } else {
      // Allow minor drag preview along vertical axis
      const clampedDy = Math.max(-cellSize * 0.4, Math.min(cellSize * 0.4, dy));
      setDragOffset({ x: 0, y: clampedDy });
    }
  };

  const handlePointerUp = (e) => {
    if (!startPosRef.current) return;
    const clientX = e.clientX || (e.changedTouches && e.changedTouches[0].clientX);
    const clientY = e.clientY || (e.changedTouches && e.changedTouches[0].clientY);
    const dx = clientX - startPosRef.current.x;
    const dy = clientY - startPosRef.current.y;

    startPosRef.current = null;
    setDragOffset({ x: 0, y: 0 });

    const dragThreshold = 18;
    const isDrag = Math.abs(dx) > dragThreshold || Math.abs(dy) > dragThreshold;

    if (isDrag) {
      // Determine drag direction
      if (isHorizontal && Math.abs(dx) > Math.abs(dy)) {
        const dragDir = dx > 0 ? 'right' : 'left';
        if (dragDir === direction) {
          onClick(vehicle);
        } else if (onSlide) {
          onSlide(vehicle, dragDir);
        }
      } else if (!isHorizontal && Math.abs(dy) > Math.abs(dx)) {
        const dragDir = dy > 0 ? 'down' : 'up';
        if (dragDir === direction) {
          onClick(vehicle);
        } else if (onSlide) {
          onSlide(vehicle, dragDir);
        }
      }
    } else {
      // Normal click / tap to drive
      onClick(vehicle);
    }
  };

  return (
    <div
      className={`vehicle-wrapper ${isHinted ? 'vehicle-hinted' : ''} ${
        isColliding ? 'vehicle-colliding' : ''
      } ${isExiting ? 'vehicle-exiting' : ''}`}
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
      title={`${vehicle.name} (Pointing ${direction}) - Tap to exit`}
    >
      <div
        className="vehicle-body"
        style={{
          width: '100%',
          height: '100%'
        }}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          height="100%"
          className="vehicle-svg"
        >
          <defs>
            <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={cTheme.highlight} />
              <stop offset="50%" stopColor={cTheme.body} />
              <stop offset="100%" stopColor={cTheme.dark} />
            </linearGradient>
          </defs>

          {/* Group rotated inside vehicle frame according to facing direction */}
          <g
            transform={
              rotationDeg !== 0
                ? `rotate(${rotationDeg}, ${width / 2}, ${height / 2})`
                : undefined
            }
          >
            {renderVehicleGraphics(type, width, height, cTheme, length, orientation, direction)}
          </g>
        </svg>

        {/* Direction guidance indicator */}
        <div className={`direction-arrow dir-${direction}`}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
            <path d="M12 4l-6 6h4v10h4V10h4z" />
          </svg>
        </div>

        {/* Hint pulse beacon */}
        {isHinted && (
          <div className="hint-beacon">
            <span className="beacon-ring" />
            <span className="beacon-arrow">⬆</span>
          </div>
        )}

        {/* Bump collision splash */}
        {isColliding && (
          <div className="collision-splash">
            <span className="bump-text">BUMP!</span>
          </div>
        )}
      </div>
    </div>
  );
}

// 2D SVG Graphics for Car, Van, Bus, Truck
function renderVehicleGraphics(type, width, height, cTheme, length, orientation, direction) {
  // We draw the vehicle in its base orientation, with front pointing upwards (Y = 0 is front)
  // When rotated, width & height map accordingly
  const pad = 3;
  const w = width - pad * 2;
  const h = height - pad * 2;
  const x = pad;
  const y = pad;

  if (type === 'bus') {
    // BUS: Long body with dual roof vents, front windshield, side windows, wheels
    return (
      <g>
        {/* Wheels shadow / outline */}
        <rect x={x - 2} y={y + 12} width="4" height="14" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + 12} width="4" height="14" rx="2" fill="#1e272e" />
        <rect x={x - 2} y={y + h - 26} width="4" height="14" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + h - 26} width="4" height="14" rx="2" fill="#1e272e" />

        {/* Bus Body */}
        <rect x={x} y={y} width={w} height={h} rx="8" fill={cTheme.body} stroke={cTheme.dark} strokeWidth="2.5" />

        {/* Front Headlights */}
        <rect x={x + 5} y={y + 2} width="8" height="4" rx="2" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />
        <rect x={x + w - 13} y={y + 2} width="8" height="4" rx="2" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />

        {/* Front Panoramic Windshield */}
        <path
          d={`M ${x + 6} ${y + 8} Q ${x + w / 2} ${y + 6} ${x + w - 6} ${y + 8} L ${x + w - 6} ${y + 20} Q ${x + w / 2} ${y + 22} ${x + 6} ${y + 20} Z`}
          fill="#37474f"
          stroke="#263238"
          strokeWidth="1"
        />
        {/* Windshield glare */}
        <line x1={x + 10} y1={y + 10} x2={x + 20} y2={y + 18} stroke="#80deea" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

        {/* Roof Structure */}
        <rect x={x + 6} y={y + 24} width={w - 12} height={h - 38} rx="4" fill={cTheme.highlight} opacity="0.75" />

        {/* Roof Vents (just like reference image!) */}
        <rect x={x + w / 2 - 8} y={y + 32} width="16" height="18" rx="3" fill="#2c3e50" stroke="#1a252f" strokeWidth="1" />
        {h > 80 && (
          <rect x={x + w / 2 - 8} y={y + h - 45} width="16" height="18" rx="3" fill="#2c3e50" stroke="#1a252f" strokeWidth="1" />
        )}

        {/* Rear Window */}
        <rect x={x + 8} y={y + h - 10} width={w - 16} height="5" rx="2" fill="#37474f" />
        {/* Rear Taillights */}
        <rect x={x + 4} y={y + h - 4} width="7" height="3" rx="1.5" fill="#e53935" />
        <rect x={x + w - 11} y={y + h - 4} width="7" height="3" rx="1.5" fill="#e53935" />
      </g>
    );
  }

  if (type === 'van') {
    // VAN: Delivery van with driver cabin and tall cargo box (white van style)
    return (
      <g>
        {/* Wheels */}
        <rect x={x - 2} y={y + 10} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + 10} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x - 2} y={y + h - 22} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + h - 22} width="4" height="12" rx="2" fill="#1e272e" />

        {/* Main Body */}
        <rect x={x} y={y} width={w} height={h} rx="7" fill={cTheme.body} stroke={cTheme.dark} strokeWidth="2.5" />

        {/* Front Headlights */}
        <circle cx={x + 7} cy={y + 4} r="3" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />
        <circle cx={x + w - 7} cy={y + 4} r="3" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />

        {/* Front Windshield */}
        <rect x={x + 5} y={y + 8} width={w - 10} height="14" rx="3" fill="#37474f" stroke="#263238" strokeWidth="1" />
        {/* Glare */}
        <line x1={x + 8} y1={y + 10} x2={x + 16} y2={y + 20} stroke="#cfd8dc" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />

        {/* Cargo Compartment Box */}
        <rect x={x + 4} y={y + 26} width={w - 8} height={h - 32} rx="4" fill="#ffffff" stroke="#b0bec5" strokeWidth="1.5" />

        {/* Cargo door middle split line */}
        <line x1={x + w / 2} y1={y + 26} x2={x + w / 2} y2={y + h - 6} stroke="#b0bec5" strokeWidth="1.2" strokeDasharray="3 2" />

        {/* Rear Taillights */}
        <rect x={x + 4} y={y + h - 4} width="6" height="3" rx="1.5" fill="#e53935" />
        <rect x={x + w - 10} y={y + h - 4} width="6" height="3" rx="1.5" fill="#e53935" />
      </g>
    );
  }

  if (type === 'truck') {
    // TRUCK: Hauler cab + cargo flatbed/container
    return (
      <g>
        {/* Wheels */}
        <rect x={x - 2} y={y + 10} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + 10} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x - 2} y={y + h - 22} width="4" height="12" rx="2" fill="#1e272e" />
        <rect x={x + w - 2} y={y + h - 22} width="4" height="12" rx="2" fill="#1e272e" />

        {/* Truck Frame */}
        <rect x={x} y={y} width={w} height={h} rx="6" fill={cTheme.body} stroke={cTheme.dark} strokeWidth="2.5" />

        {/* Front Cab */}
        <rect x={x + 3} y={y + 3} width={w - 6} height="24" rx="4" fill={cTheme.highlight} stroke={cTheme.dark} strokeWidth="1.5" />
        {/* Front Windshield */}
        <rect x={x + 6} y={y + 7} width={w - 12} height="12" rx="2.5" fill="#263238" />

        {/* Headlights */}
        <circle cx={x + 6} cy={y + 4} r="2.5" fill="#fff9c4" />
        <circle cx={x + w - 6} cy={y + 4} r="2.5" fill="#fff9c4" />

        {/* Cargo Container with Corrugated Ridges */}
        <rect x={x + 4} y={y + 32} width={w - 8} height={h - 38} rx="3" fill="#2c3e50" stroke="#1a252f" strokeWidth="1.5" />
        {/* Ridges */}
        <line x1={x + 8} y1={y + 42} x2={x + w - 8} y2={y + 42} stroke="#455a64" strokeWidth="2" />
        <line x1={x + 8} y1={y + 54} x2={x + w - 8} y2={y + 54} stroke="#455a64" strokeWidth="2" />
        <line x1={x + 8} y1={y + 66} x2={x + w - 8} y2={y + 66} stroke="#455a64" strokeWidth="2" />

        {/* Rear bumper */}
        <rect x={x + 4} y={y + h - 4} width={w - 8} height="3" rx="1.5" fill="#e53935" />
      </g>
    );
  }

  // DEFAULT: CAR (Streamlined 2-cell sports car / sedan)
  return (
    <g>
      {/* 4 Wheels */}
      <rect x={x - 2} y={y + 8} width="4" height="12" rx="2" fill="#1e272e" />
      <rect x={x + w - 2} y={y + 8} width="4" height="12" rx="2" fill="#1e272e" />
      <rect x={x - 2} y={y + h - 20} width="4" height="12" rx="2" fill="#1e272e" />
      <rect x={x + w - 2} y={y + h - 20} width="4" height="12" rx="2" fill="#1e272e" />

      {/* Car Body Outer Shell */}
      <rect x={x} y={y} width={w} height={h} rx="8" fill={cTheme.body} stroke={cTheme.dark} strokeWidth="2.5" />

      {/* Front Headlights */}
      <rect x={x + 4} y={y + 2} width="6" height="3" rx="1.5" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />
      <rect x={x + w - 10} y={y + 2} width="6" height="3" rx="1.5" fill="#fff9c4" stroke="#fbc02d" strokeWidth="0.8" />

      {/* Front Hood Ridge */}
      <line x1={x + 10} y1={y + 4} x2={x + w - 10} y2={y + 4} stroke={cTheme.highlight} strokeWidth="1" />

      {/* Front Windshield */}
      <path
        d={`M ${x + 5} ${y + 12} L ${x + w - 5} ${y + 12} L ${x + w - 7} ${y + 22} L ${x + 7} ${y + 22} Z`}
        fill="#37474f"
        stroke="#263238"
        strokeWidth="1"
      />
      {/* Windshield Reflection */}
      <line x1={x + 8} y1={y + 14} x2={x + 14} y2={y + 20} stroke="#80deea" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

      {/* Roof Cabin with Sunroof / Panel */}
      <rect x={x + 6} y={y + 23} width={w - 12} height={h - 38} rx="4" fill={cTheme.highlight} stroke={cTheme.dark} strokeWidth="1" />
      <rect x={x + 9} y={y + 26} width={w - 18} height={h - 44} rx="2" fill="#455a64" opacity="0.6" />

      {/* Rear Windshield */}
      <path
        d={`M ${x + 7} ${y + h - 15} L ${x + w - 7} ${y + h - 15} L ${x + 5} ${y + h - 7} L ${x + w - 5} ${y + h - 7} Z`}
        fill="#37474f"
      />

      {/* Rear Taillights */}
      <rect x={x + 4} y={y + h - 4} width="6" height="3" rx="1.5" fill="#e53935" />
      <rect x={x + w - 10} y={y + h - 4} width="6" height="3" rx="1.5" fill="#e53935" />
    </g>
  );
}

import React, { useState } from 'react';
import { sounds } from '../services/sound';

const VEHICLE_CATALOG = [
  {
    id: 'car-sport',
    type: 'car',
    name: 'Volt GT Sports Sedan',
    category: 'Sedan',
    length: 2,
    colors: ['red', 'yellow', 'purple', 'green', 'blue', 'pink'],
    speed: '95 km/h',
    handling: 'A+',
    description: 'Agile 2-tile compact sports car. Quick unparking maneuvers in tight corners.'
  },
  {
    id: 'van-delivery',
    type: 'van',
    name: 'Express Cargo Van',
    category: 'Commercial',
    length: 2,
    colors: ['white', 'blue', 'yellow'],
    speed: '80 km/h',
    handling: 'B+',
    description: 'Medium 2-tile utility vehicle with high cargo capacity and rear split doors.'
  },
  {
    id: 'bus-city',
    type: 'bus',
    name: 'Metro City Transit Bus',
    category: 'Public Transit',
    length: 3,
    colors: ['cyan', 'yellow', 'green'],
    speed: '65 km/h',
    handling: 'B',
    description: '3-tile public shuttle. Features dual rooftop AC vents and panoramic glass.'
  },
  {
    id: 'bus-express',
    type: 'bus',
    name: 'Apex Long-Haul Coach',
    category: 'Intercity Bus',
    length: 4,
    colors: ['orange', 'cyan', 'purple'],
    speed: '75 km/h',
    handling: 'C+',
    description: 'Massive 4-tile highway cruiser. Demands clear unobstructed aisles to unpark.'
  },
  {
    id: 'truck-hauler',
    type: 'truck',
    name: 'Titan Freight Hauler',
    category: 'Heavy Cargo',
    length: 3,
    colors: ['blue', 'red', 'white'],
    speed: '70 km/h',
    handling: 'B-',
    description: 'Heavy duty 3-tile logistics truck with steel corrugated cargo container.'
  }
];

export default function GaragePage({ onBackToPlay }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const vehicle = VEHICLE_CATALOG[selectedIdx];
  const [currentColor, setCurrentColor] = useState(vehicle.colors[0]);

  const handleSelectVehicle = (idx) => {
    sounds.playClick();
    setSelectedIdx(idx);
    setCurrentColor(VEHICLE_CATALOG[idx].colors[0]);
  };

  const handleTestHorn = () => {
    sounds.playHonk();
  };

  const handleRevEngine = () => {
    sounds.playEngine(1.2);
  };

  return (
    <div className="page-view garage-page animate-pop-in">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">🚗 3D Vehicle Garage</h1>
          <p className="page-subtitle">Inspect 3D fleet models, customize paints, and test sounds</p>
        </div>
        <button className="action-btn back-btn" onClick={onBackToPlay}>
          🎮 Back to Game
        </button>
      </div>

      <div className="garage-grid-layout">
        {/* Left: Vehicle List Selector */}
        <div className="vehicle-selector-col">
          <h3 className="section-label">Fleet Models</h3>
          <div className="vehicle-list">
            {VEHICLE_CATALOG.map((item, idx) => (
              <button
                key={item.id}
                className={`vehicle-card-btn ${selectedIdx === idx ? 'card-selected' : ''}`}
                onClick={() => handleSelectVehicle(idx)}
              >
                <div className="card-btn-icon">
                  {item.type === 'bus' ? '🚌' : item.type === 'van' ? '🚐' : item.type === 'truck' ? '🚛' : '🚗'}
                </div>
                <div className="card-btn-info">
                  <span className="card-model-name">{item.name}</span>
                  <span className="card-category-tag">{item.category} • {item.length} Tiles</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center: 3D Turntable Inspection Bay */}
        <div className="turntable-col">
          <div className="turntable-podium">
            <div className="podium-halo" />
            <div className="turntable-mesh-wrapper">
              <div className="showcase-3d-model">
                <div className="showcase-icon-large">
                  {vehicle.type === 'bus' ? '🚌' : vehicle.type === 'van' ? '🚐' : vehicle.type === 'truck' ? '🚛' : '🏎️'}
                </div>
                <div className="showcase-badge-spec">3D High-Res Mesh</div>
              </div>
            </div>
          </div>

          {/* Sound & Engine Test Controls */}
          <div className="turntable-actions-row">
            <button className="sound-test-btn" onClick={handleTestHorn}>
              📢 Honk Horn
            </button>
            <button className="sound-test-btn rev-btn" onClick={handleRevEngine}>
              💨 Rev Engine
            </button>
          </div>

          {/* Custom Paint Selector */}
          <div className="paint-shop-box">
            <span className="paint-title">Custom Paint Finish:</span>
            <div className="paint-swatches-row">
              {vehicle.colors.map((c) => (
                <button
                  key={c}
                  className={`swatch-circle swatch-${c} ${currentColor === c ? 'swatch-active' : ''}`}
                  onClick={() => {
                    sounds.playClick();
                    setCurrentColor(c);
                  }}
                  title={c}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Technical Vehicle Specifications */}
        <div className="vehicle-specs-col">
          <div className="spec-card">
            <h3 className="spec-model-title">{vehicle.name}</h3>
            <p className="spec-description">{vehicle.description}</p>

            <div className="specs-list">
              <div className="spec-row">
                <span className="spec-prop">Length</span>
                <span className="spec-data">{vehicle.length} Grid Units</span>
              </div>
              <div className="spec-row">
                <span className="spec-prop">Top Speed</span>
                <span className="spec-data">{vehicle.speed}</span>
              </div>
              <div className="spec-row">
                <span className="spec-prop">Turn Agility</span>
                <span className="spec-data">{vehicle.handling}</span>
              </div>
              <div className="spec-row">
                <span className="spec-prop">Active Paint</span>
                <span className="spec-data capitalize">{currentColor} Metallic</span>
              </div>
            </div>

            <div className="fleet-status-banner">
              <span>✅ Certified Street Legal & Parking Approved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

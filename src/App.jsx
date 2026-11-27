import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import CityBackdrop from './components/CityBackdrop';
import ParkingLot from './components/ParkingLot';
import Controls from './components/Controls';
import WinModal from './components/WinModal';
import GameOverModal from './components/GameOverModal';
import SettingsModal from './components/SettingsModal';
import LevelSelectModal from './components/LevelSelectModal';
import { LEVELS } from './services/levels';
import { checkExitPath, getHintVehicle } from './services/puzzleLogic';
import { sounds } from './services/sound';

export default function App() {
  // Saved persistence states
  const [currentLevelId, setCurrentLevelId] = useState(() => {
    return Number(localStorage.getItem('parking_lvl')) || 1;
  });
  const [unlockedLevel, setUnlockedLevel] = useState(() => {
    return Number(localStorage.getItem('parking_unlocked')) || 1;
  });
  const [coins, setCoins] = useState(() => {
    return Number(localStorage.getItem('parking_coins')) || 100;
  });
  const [levelStars, setLevelStars] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('parking_stars')) || {};
    } catch {
      return {};
    }
  });
  const [muted, setMuted] = useState(false);

  // Active game session states
  const currentLevel = LEVELS.find((l) => l.id === currentLevelId) || LEVELS[0];
  const [vehicles, setVehicles] = useState(currentLevel.vehicles);
  const [lives, setLives] = useState(3);
  const [moves, setMoves] = useState(0);
  const [undoStack, setUndoStack] = useState([]);

  // Animation states
  const [hintedVehicleId, setHintedVehicleId] = useState(null);
  const [collidingVehicleId, setCollidingVehicleId] = useState(null);
  const [exitingVehicleId, setExitingVehicleId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Modals
  const [isWin, setIsWin] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLevelSelectOpen, setIsLevelSelectOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('parking_lvl', currentLevelId);
  }, [currentLevelId]);

  useEffect(() => {
    localStorage.setItem('parking_unlocked', unlockedLevel);
  }, [unlockedLevel]);

  useEffect(() => {
    localStorage.setItem('parking_coins', coins);
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('parking_stars', JSON.stringify(levelStars));
  }, [levelStars]);

  // Load level fresh
  const loadLevel = useCallback((lvlId) => {
    const lvl = LEVELS.find((l) => l.id === lvlId) || LEVELS[0];
    setCurrentLevelId(lvl.id);
    setVehicles(JSON.parse(JSON.stringify(lvl.vehicles)));
    setLives(3);
    setMoves(0);
    setUndoStack([]);
    setHintedVehicleId(null);
    setCollidingVehicleId(null);
    setExitingVehicleId(null);
    setIsWin(false);
    setIsGameOver(false);
  }, []);

  // When level ID changes
  useEffect(() => {
    loadLevel(currentLevelId);
  }, [currentLevelId, loadLevel]);

  // Show temporary toast message
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  // Handle vehicle tap / unparking attempt
  const handleVehicleClick = (vehicle) => {
    if (isWin || isGameOver || exitingVehicleId || collidingVehicleId) return;

    sounds.init();
    sounds.resume();

    // Check exit clearance
    const result = checkExitPath(vehicle, vehicles, currentLevel.grid);

    if (result.canExit) {
      // Clear path! Vehicle zooms out
      sounds.playEngine();
      setTimeout(() => sounds.playExit(), 100);

      setExitingVehicleId(vehicle.id);
      if (hintedVehicleId === vehicle.id) {
        setHintedVehicleId(null);
      }

      // Record to undo stack
      setUndoStack((prev) => [
        ...prev,
        {
          type: 'exit',
          vehicle: { ...vehicle },
          prevLives: lives
        }
      ]);
      setMoves((m) => m + 1);

      // Animate driving off
      setTimeout(() => {
        const remaining = vehicles.filter((v) => v.id !== vehicle.id);
        setVehicles(remaining);
        setExitingVehicleId(null);

        // Check if all vehicles cleared
        if (remaining.length === 0) {
          handleLevelComplete();
        }
      }, 400);
    } else {
      // Collision! Bump into blocking vehicle
      sounds.playBump();
      setTimeout(() => sounds.playHonk(), 50);

      setCollidingVehicleId(vehicle.id);
      setTimeout(() => {
        setCollidingVehicleId(null);
      }, 450);

      // Deduct 1 life
      const nextLives = lives - 1;
      setLives(nextLives);
      showToast('⚠️ Bump! Path is blocked by another vehicle.');

      if (nextLives <= 0) {
        setTimeout(() => {
          sounds.playGameOver();
          setIsGameOver(true);
        }, 500);
      }
    }
  };

  // Handle slide maneuver
  const handleVehicleSlide = (vehicle, direction) => {
    // If player drags along axis, check if space is available
    if (isWin || isGameOver || exitingVehicleId || collidingVehicleId) return;

    // For simplicity and clarity in Phase 1 2D: tapping sends the vehicle forward.
    // If dragged in forward direction, trigger exit attempt:
    if (direction === vehicle.direction) {
      handleVehicleClick(vehicle);
    }
  };

  // Level completion logic
  const handleLevelComplete = () => {
    sounds.playWin();

    // Calculate stars: 3 stars if 3 lives, 2 stars if 2 lives, 1 star if 1 life
    const starsWon = Math.max(1, lives);
    const coinsReward = 50 + starsWon * 10;

    setCoins((c) => c + coinsReward);
    setLevelStars((prev) => ({
      ...prev,
      [currentLevelId]: Math.max(prev[currentLevelId] || 0, starsWon)
    }));

    if (currentLevelId >= unlockedLevel && currentLevelId < LEVELS.length) {
      setUnlockedLevel(currentLevelId + 1);
    }

    setIsWin(true);

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  // Hint button handler (costs 50 coins)
  const handleHint = () => {
    if (coins < 50) {
      sounds.playBump();
      showToast('🪙 Need 50 coins for a hint! Tap "+" on coins.');
      return;
    }

    const hint = getHintVehicle(vehicles, currentLevel.grid);
    if (hint) {
      setCoins((c) => c - 50);
      sounds.playHint();
      setHintedVehicleId(hint.vehicle.id);
      showToast(`💡 Hint: ${hint.vehicle.name} is ready to exit!`);
    } else {
      sounds.playBump();
      showToast('No vehicle has a direct unblocked exit currently.');
    }
  };

  // Undo button handler
  const handleUndo = () => {
    if (undoStack.length === 0) return;

    sounds.playUndo();
    const lastAction = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));

    if (lastAction.type === 'exit') {
      setVehicles((prev) => [...prev, lastAction.vehicle]);
      setMoves((m) => Math.max(0, m - 1));
      showToast(`↩ Returned ${lastAction.vehicle.name} to parking bay`);
    }
  };

  // Revive with 50 coins
  const handleRevive = () => {
    if (coins < 50) {
      sounds.playBump();
      showToast('Need 50 coins to revive!');
      return;
    }
    setCoins((c) => c - 50);
    setLives(3);
    setIsGameOver(false);
    showToast('❤️ Revived with full hearts!');
  };

  // Toggle sound
  const handleToggleMute = () => {
    sounds.muted = !sounds.muted;
    setMuted(sounds.muted);
  };

  return (
    <div className="game-screen-wrapper">
      <div className="mobile-phone-frame">
        {/* Top Header Bar */}
        <Header
          level={currentLevel.id}
          lives={lives}
          maxLives={3}
          coins={coins}
          onAddCoins={(amount) => setCoins((c) => c + amount)}
          onOpenLevelSelect={() => setIsLevelSelectOpen(true)}
          onRestart={() => loadLevel(currentLevelId)}
        />

        {/* Backdrop Skyline */}
        <CityBackdrop />

        {/* Level Name & Subtitle banner */}
        <div className="level-info-bar">
          <span className="level-title-badge">{currentLevel.name}</span>
          <span className="level-subtitle-text">{currentLevel.subtitle}</span>
        </div>

        {/* Central Parking Lot Puzzle Arena */}
        <div className="parking-stage">
          <ParkingLot
            gridConfig={currentLevel.grid}
            vehicles={vehicles}
            hintedVehicleId={hintedVehicleId}
            collidingVehicleId={collidingVehicleId}
            exitingVehicleId={exitingVehicleId}
            onVehicleClick={handleVehicleClick}
            onVehicleSlide={handleVehicleSlide}
          />
        </div>

        {/* Bottom Control Bar */}
        <Controls
          onHint={handleHint}
          onUndo={handleUndo}
          onRestart={() => loadLevel(currentLevelId)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          canUndo={undoStack.length > 0}
          hintCost={50}
          coins={coins}
        />

        {/* Feedback Toast */}
        {toastMessage && (
          <div className="toast-notification animate-bounce-in">
            {toastMessage}
          </div>
        )}

        {/* Win Modal */}
        {isWin && (
          <WinModal
            level={currentLevel.id}
            stars={Math.max(1, lives)}
            moves={moves}
            coinsEarned={50 + Math.max(1, lives) * 10}
            hasNextLevel={currentLevelId < LEVELS.length}
            onNextLevel={() => setCurrentLevelId((l) => l + 1)}
            onReplay={() => loadLevel(currentLevelId)}
            onLevelSelect={() => {
              setIsWin(false);
              setIsLevelSelectOpen(true);
            }}
          />
        )}

        {/* Game Over Modal */}
        {isGameOver && (
          <GameOverModal
            level={currentLevel.id}
            coins={coins}
            onRevive={handleRevive}
            onRestart={() => loadLevel(currentLevelId)}
            onLevelSelect={() => {
              setIsGameOver(false);
              setIsLevelSelectOpen(true);
            }}
          />
        )}

        {/* Settings Modal */}
        {isSettingsOpen && (
          <SettingsModal
            muted={muted}
            onToggleMute={handleToggleMute}
            onClose={() => setIsSettingsOpen(false)}
            onOpenLevelSelect={() => {
              setIsSettingsOpen(false);
              setIsLevelSelectOpen(true);
            }}
            onResetProgress={() => {
              localStorage.clear();
              setUnlockedLevel(1);
              setCurrentLevelId(1);
              setCoins(100);
              setLevelStars({});
              loadLevel(1);
            }}
          />
        )}

        {/* Level Select Modal */}
        {isLevelSelectOpen && (
          <LevelSelectModal
            currentLevel={currentLevelId}
            unlockedLevel={unlockedLevel}
            levelStars={levelStars}
            onSelectLevel={(lvlId) => loadLevel(lvlId)}
            onClose={() => setIsLevelSelectOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

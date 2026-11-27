import React, { useState, useEffect, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Header from './components/Header';
import CityBackdrop from './components/CityBackdrop';
import ParkingLot3D from './components/ParkingLot3D';
import DesktopSidebar from './components/DesktopSidebar';
import Controls from './components/Controls';
import GaragePage from './components/GaragePage';
import LevelMapPage from './components/LevelMapPage';
import AchievementsPage from './components/AchievementsPage';
import GuidePage from './components/GuidePage';
import WinModal from './components/WinModal';
import GameOverModal from './components/GameOverModal';
import SettingsModal from './components/SettingsModal';
import LevelSelectModal from './components/LevelSelectModal';
import { LEVELS } from './services/levels';
import { checkExitPath, getHintVehicle } from './services/puzzleLogic';
import { sounds } from './services/sound';

export default function App() {
  // Navigation & View Mode
  const [activeTab, setActiveTab] = useState('play'); // 'play', 'levels', 'garage', 'achievements', 'guide'
  const [viewMode, setViewMode] = useState(() => {
    // Default to 'desktop' if screen width is >= 768px, else 'mobile'
    return window.innerWidth >= 768 ? 'desktop' : 'mobile';
  });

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

  // Active puzzle session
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

  // Calculate total stars
  const totalStars = useMemo(() => {
    return Object.values(levelStars).reduce((sum, s) => sum + s, 0);
  }, [levelStars]);

  // Sync state to localStorage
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

  // Load a level fresh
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

  // Temporary toast feedback
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  // Vehicle unparking / click handler
  const handleVehicleClick = (vehicle) => {
    if (isWin || isGameOver || exitingVehicleId || collidingVehicleId) return;

    sounds.init();
    sounds.resume();

    const result = checkExitPath(vehicle, vehicles, currentLevel.grid);

    if (result.canExit) {
      // Clear path! 3D drive out animation
      sounds.playEngine();
      setTimeout(() => sounds.playExit(), 80);

      setExitingVehicleId(vehicle.id);
      if (hintedVehicleId === vehicle.id) {
        setHintedVehicleId(null);
      }

      setUndoStack((prev) => [
        ...prev,
        {
          type: 'exit',
          vehicle: { ...vehicle }
        }
      ]);
      setMoves((m) => m + 1);

      setTimeout(() => {
        const remaining = vehicles.filter((v) => v.id !== vehicle.id);
        setVehicles(remaining);
        setExitingVehicleId(null);

        if (remaining.length === 0) {
          handleLevelComplete();
        }
      }, 450);
    } else {
      // 3D Collision Bumper Recoil
      sounds.playBump();
      setTimeout(() => sounds.playHonk(), 40);

      setCollidingVehicleId(vehicle.id);
      setTimeout(() => {
        setCollidingVehicleId(null);
      }, 450);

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

  // Drag slide handler
  const handleVehicleSlide = (vehicle, direction) => {
    if (isWin || isGameOver || exitingVehicleId || collidingVehicleId) return;
    if (direction === vehicle.direction) {
      handleVehicleClick(vehicle);
    }
  };

  // Level Win
  const handleLevelComplete = () => {
    sounds.playWin();
    const starsWon = Math.max(1, lives);
    const coinsReward = 50 + starsWon * 15;

    setCoins((c) => c + coinsReward);
    setLevelStars((prev) => ({
      ...prev,
      [currentLevelId]: Math.max(prev[currentLevelId] || 0, starsWon)
    }));

    if (currentLevelId >= unlockedLevel && currentLevelId < LEVELS.length) {
      setUnlockedLevel(currentLevelId + 1);
    }

    setIsWin(true);

    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  // Hint handler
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
      showToast(`💡 Hint: ${hint.vehicle.name} has a clear exit!`);
    } else {
      sounds.playBump();
      showToast('No vehicle has a direct unblocked exit currently.');
    }
  };

  // Undo handler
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

  // Revive handler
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

  // Sound toggle
  const handleToggleMute = () => {
    sounds.muted = !sounds.muted;
    setMuted(sounds.muted);
  };

  // View mode toggle
  const handleToggleViewMode = () => {
    sounds.playClick();
    setViewMode((vm) => (vm === 'desktop' ? 'mobile' : 'desktop'));
  };

  // Keyboard shortcuts (Desktop)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeTab !== 'play' || isWin || isGameOver) return;
      const key = e.key.toLowerCase();
      if (key === 'h') {
        handleHint();
      } else if (key === 'z') {
        handleUndo();
      } else if (key === 'r') {
        loadLevel(currentLevelId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, isWin, isGameOver, coins, vehicles, undoStack, currentLevelId, loadLevel]);

  return (
    <div className={`app-root-container layout-${viewMode}`}>
      {/* Top Global Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        coins={coins}
        onAddCoins={(amount) => setCoins((c) => c + amount)}
        totalStars={totalStars}
        muted={muted}
        onToggleMute={handleToggleMute}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
      />

      {/* Main Content Area */}
      <main className="main-viewport">
        {/* TAB 1: 3D PLAY ARENA */}
        {activeTab === 'play' && (
          <div className="play-scene-layout">
            {/* Desktop Left HUD Sidebar */}
            {viewMode === 'desktop' && (
              <DesktopSidebar
                currentLevel={currentLevel}
                vehiclesCount={vehicles.length}
                totalVehicles={currentLevel.vehicles.length}
                moves={moves}
                lives={lives}
                coins={coins}
                onHint={handleHint}
                onUndo={handleUndo}
                onRestart={() => loadLevel(currentLevelId)}
                onOpenLevelSelect={() => setIsLevelSelectOpen(true)}
                canUndo={undoStack.length > 0}
                hintCost={50}
              />
            )}

            {/* Central 3D Stage / Mobile Frame Container */}
            <div className={`game-arena-wrapper arena-${viewMode}`}>
              {/* Header HUD (In mobile mode or top of arena) */}
              <Header
                level={currentLevel.id}
                lives={lives}
                maxLives={3}
                coins={coins}
                onAddCoins={(amount) => setCoins((c) => c + amount)}
                onOpenLevelSelect={() => setIsLevelSelectOpen(true)}
                onRestart={() => loadLevel(currentLevelId)}
              />

              {/* Skyline Sunset Backdrop */}
              <CityBackdrop />

              {/* Subtitle Bar */}
              <div className="level-info-bar">
                <span className="level-title-badge">{currentLevel.name}</span>
                <span className="level-subtitle-text">{currentLevel.subtitle}</span>
              </div>

              {/* Central 3D Isometric Parking Lot Arena */}
              <div className="parking-stage-3d">
                <ParkingLot3D
                  gridConfig={currentLevel.grid}
                  vehicles={vehicles}
                  hintedVehicleId={hintedVehicleId}
                  collidingVehicleId={collidingVehicleId}
                  exitingVehicleId={exitingVehicleId}
                  onVehicleClick={handleVehicleClick}
                  onVehicleSlide={handleVehicleSlide}
                />
              </div>

              {/* Bottom Mobile / Arena Controls */}
              <Controls
                onHint={handleHint}
                onUndo={handleUndo}
                onRestart={() => loadLevel(currentLevelId)}
                onOpenSettings={() => setIsSettingsOpen(true)}
                canUndo={undoStack.length > 0}
                hintCost={50}
                coins={coins}
              />
            </div>
          </div>
        )}

        {/* TAB 2: LEVEL MAP CAMPAIGN */}
        {activeTab === 'levels' && (
          <LevelMapPage
            currentLevel={currentLevelId}
            unlockedLevel={unlockedLevel}
            levelStars={levelStars}
            onSelectLevel={(lvlId) => {
              loadLevel(lvlId);
              setActiveTab('play');
            }}
            onBackToPlay={() => setActiveTab('play')}
          />
        )}

        {/* TAB 3: 3D GARAGE & VEHICLE SHOWROOM */}
        {activeTab === 'garage' && (
          <GaragePage onBackToPlay={() => setActiveTab('play')} />
        )}

        {/* TAB 4: ACHIEVEMENTS & TROPHIES */}
        {activeTab === 'achievements' && (
          <AchievementsPage onBackToPlay={() => setActiveTab('play')} />
        )}

        {/* TAB 5: HOW TO PLAY & RULES GUIDE */}
        {activeTab === 'guide' && (
          <GuidePage onBackToPlay={() => setActiveTab('play')} />
        )}
      </main>

      {/* Global Site Footer */}
      <Footer onSelectTab={setActiveTab} />

      {/* Floating Feedback Toast */}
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
          coinsEarned={50 + Math.max(1, lives) * 15}
          hasNextLevel={currentLevelId < LEVELS.length}
          onNextLevel={() => setCurrentLevelId((l) => l + 1)}
          onReplay={() => loadLevel(currentLevelId)}
          onLevelSelect={() => {
            setIsWin(false);
            setActiveTab('levels');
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
            setActiveTab('levels');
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
            setActiveTab('levels');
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
  );
}

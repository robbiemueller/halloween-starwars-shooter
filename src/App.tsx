import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { GameState } from './types/game';
import { useGameLoop } from './hooks/useGameLoop';
import { Player } from './components/Player';
import { Enemy } from './components/Enemy';
import { Bullet } from './components/Bullet';
import { PowerUp } from './components/PowerUp';
import { HUD } from './components/HUD';
import { Menu } from './components/Menu';
import { GameOver } from './components/GameOver';
import { StarField } from './components/StarField';
import '@fontsource/orbitron/400.css';
import '@fontsource/orbitron/700.css';
import '@fontsource/orbitron/900.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';

const INITIAL_STATE: GameState = {
  player: {
    id: 'player',
    position: { x: window.innerWidth / 2 - 30, y: window.innerHeight - 150 },
    width: 60,
    height: 60,
    health: 100,
    maxHealth: 100,
  },
  enemies: [],
  bullets: [],
  powerUps: [],
  score: 0,
  level: 1,
  gameStatus: 'menu',
  highScore: parseInt(localStorage.getItem('highScore') || '0'),
};

// Smooth lerp function for smooth movement
const lerp = (start: number, end: number, factor: number) => {
  return start + (end - start) * factor;
};

function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const targetPosition = useRef({ x: window.innerWidth / 2 - 30, y: window.innerHeight - 150 });
  const smoothingFactor = 0.35; // Increased for more responsive, less jittery movement
  const keysPressed = useRef<Set<string>>(new Set());
  const isMouseDown = useRef(false);
  const isTouching = useRef(false);
  const lastShootTime = useRef(0);

  useGameLoop({ gameState, setGameState });

  // Smooth player movement with lerp using requestAnimationFrame for smoother updates
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    let animationFrameId: number;

    const smoothMove = () => {
      setGameState((prev) => {
        const newX = lerp(prev.player.position.x, targetPosition.current.x, smoothingFactor);

        // Only update if there's a meaningful difference
        if (Math.abs(newX - prev.player.position.x) < 0.05) {
          return prev;
        }

        return {
          ...prev,
          player: {
            ...prev.player,
            position: {
              x: newX,
              y: prev.player.position.y,
            },
          },
        };
      });

      animationFrameId = requestAnimationFrame(smoothMove);
    };

    animationFrameId = requestAnimationFrame(smoothMove);
    return () => cancelAnimationFrame(animationFrameId);
  }, [gameState.gameStatus, smoothingFactor]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState.gameStatus !== 'playing') return;
    targetPosition.current.x = Math.max(0, Math.min(e.clientX - 30, window.innerWidth - 60));
  }, [gameState.gameStatus]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (gameState.gameStatus !== 'playing') return;
    e.preventDefault();

    const touch = e.touches[0];
    targetPosition.current.x = Math.max(0, Math.min(touch.clientX - 30, window.innerWidth - 60));
  }, [gameState.gameStatus]);

  const shoot = useCallback(() => {
    if (gameState.gameStatus !== 'playing') return;

    const now = Date.now();
    const shootCooldown = 100; // Reduced from 150ms to 100ms

    // Check cooldown to prevent too many bullets
    if (now - lastShootTime.current < shootCooldown) return;
    lastShootTime.current = now;

    setGameState((prev) => {
      const newBullets = [];
      const weapon = prev.player.activeWeapon || 'normal';
      const centerX = prev.player.position.x + 25;
      const startY = prev.player.position.y - 10;

      if (weapon === 'tripleshot') {
        // Triple shot - three bullets in a straight line
        newBullets.push(
          {
            id: `bullet-${now}-center`,
            position: { x: centerX, y: startY },
            width: 8,
            height: 20,
            damage: 1,
          },
          {
            id: `bullet-${now}-left`,
            position: { x: centerX - 20, y: startY },
            width: 8,
            height: 20,
            damage: 1,
          },
          {
            id: `bullet-${now}-right`,
            position: { x: centerX + 20, y: startY },
            width: 8,
            height: 20,
            damage: 1,
          }
        );
      } else if (weapon === 'spread') {
        // Spread shot - five bullets in a fan pattern
        newBullets.push(
          {
            id: `bullet-${now}-center`,
            position: { x: centerX, y: startY },
            width: 8,
            height: 20,
            damage: 1,
            velocity: { x: 0, y: -10 },
          },
          {
            id: `bullet-${now}-left1`,
            position: { x: centerX - 10, y: startY },
            width: 8,
            height: 20,
            damage: 1,
            velocity: { x: -2, y: -10 },
          },
          {
            id: `bullet-${now}-left2`,
            position: { x: centerX - 15, y: startY },
            width: 8,
            height: 20,
            damage: 1,
            velocity: { x: -4, y: -10 },
          },
          {
            id: `bullet-${now}-right1`,
            position: { x: centerX + 10, y: startY },
            width: 8,
            height: 20,
            damage: 1,
            velocity: { x: 2, y: -10 },
          },
          {
            id: `bullet-${now}-right2`,
            position: { x: centerX + 15, y: startY },
            width: 8,
            height: 20,
            damage: 1,
            velocity: { x: 4, y: -10 },
          }
        );
      } else if (weapon === 'laser') {
        // Laser - thick powerful beam
        newBullets.push({
          id: `bullet-${now}-laser`,
          position: { x: centerX - 2, y: startY },
          width: 12,
          height: 40,
          damage: 3,
        });
      } else {
        // Normal shot
        newBullets.push({
          id: `bullet-${now}-${Math.random()}`,
          position: { x: centerX, y: startY },
          width: 8,
          height: 20,
          damage: 1,
        });
      }

      return {
        ...prev,
        bullets: [...prev.bullets, ...newBullets],
      };
    });

    // Play shoot sound
    playSound('shoot');
  }, [gameState.gameStatus]);

  const handleMouseDown = useCallback(() => {
    isMouseDown.current = true;
    shoot(); // Immediate shoot on mouse down
  }, [shoot]);

  const handleMouseUp = useCallback(() => {
    isMouseDown.current = false;
  }, []);

  const handleTouchStart = useCallback(() => {
    isTouching.current = true;
    shoot(); // Immediate shoot on touch start
  }, [shoot]);

  const handleTouchEnd = useCallback(() => {
    isTouching.current = false;
  }, []);

  const playSound = (type: 'shoot' | 'hit' | 'powerup') => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      if (type === 'shoot') {
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      }
    } catch (e) {
      // Silently fail if audio context is not supported
    }
  };

  const startGame = useCallback(() => {
    setGameState({
      ...INITIAL_STATE,
      highScore: gameState.highScore,
      gameStatus: 'playing',
    });
  }, [gameState.highScore]);

  const restartGame = useCallback(() => {
    setGameState({
      ...INITIAL_STATE,
      highScore: gameState.highScore,
      gameStatus: 'menu',
    });
  }, [gameState.highScore]);

  // Keyboard controls
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Immediate shoot on first spacebar press
      if (e.key === ' ' && !keysPressed.current.has(' ')) {
        shoot();
      }

      keysPressed.current.add(e.key);

      // Prevent default for arrow keys and spacebar
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState.gameStatus, shoot]);

  // Update player position based on keyboard input
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const updateKeyboardMovement = () => {
      const speed = 8;
      let newX = targetPosition.current.x;

      if (keysPressed.current.has('ArrowLeft') || keysPressed.current.has('a')) {
        newX -= speed;
      }
      if (keysPressed.current.has('ArrowRight') || keysPressed.current.has('d')) {
        newX += speed;
      }

      targetPosition.current.x = Math.max(0, Math.min(newX, window.innerWidth - 60));
    };

    const interval = setInterval(updateKeyboardMovement, 16);
    return () => clearInterval(interval);
  }, [gameState.gameStatus]);

  // Auto-shoot when space, mouse, or touch is held
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const interval = setInterval(() => {
      const shouldShoot =
        keysPressed.current.has(' ') ||
        isMouseDown.current ||
        isTouching.current;

      if (shouldShoot) {
        shoot();
      }
    }, 100); // Reduced to 100ms for more responsive shooting

    return () => clearInterval(interval);
  }, [gameState.gameStatus, shoot]);

  return (
    <div
      className="game-container w-screen h-screen overflow-hidden cursor-crosshair relative"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-950 to-black" />

      {/* Game Background Image - Only visible during gameplay */}
      {gameState.gameStatus === 'playing' && (
        <div
          className="absolute inset-0 bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/game-background.png)',
            backgroundSize: '100% auto',
            backgroundPosition: 'center center',
            opacity: 0.3,
          }}
        />
      )}

      {/* Animated color overlays */}
      <div className="absolute inset-0">
        <div
          className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-orange-900/20 to-transparent"
          style={{
            animation: 'pulse 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-purple-900/20 to-transparent"
          style={{
            animation: 'pulse 6s ease-in-out infinite reverse',
          }}
        />
      </div>

      <StarField />

      <AnimatePresence>
        {gameState.gameStatus === 'menu' && <Menu onStart={startGame} />}
        {gameState.gameStatus === 'gameover' && (
          <GameOver
            score={gameState.score}
            highScore={gameState.highScore}
            onRestart={restartGame}
          />
        )}
      </AnimatePresence>

      {gameState.gameStatus === 'playing' && (
        <>
          <HUD
            score={gameState.score}
            level={gameState.level}
            health={gameState.player.health}
            maxHealth={gameState.player.maxHealth}
            highScore={gameState.highScore}
            activeWeapon={gameState.player.activeWeapon}
          />

          <Player player={gameState.player} />

          {gameState.enemies.map((enemy) => (
            <Enemy key={enemy.id} enemy={enemy} />
          ))}

          {gameState.bullets.map((bullet) => (
            <Bullet key={bullet.id} bullet={bullet} />
          ))}

          {gameState.powerUps.map((powerUp) => (
            <PowerUp key={powerUp.id} powerUp={powerUp} />
          ))}
        </>
      )}
    </div>
  );
}

export default App;

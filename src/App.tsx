import { useState, useCallback, useEffect } from 'react';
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

function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  useGameLoop({ gameState, setGameState });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState((prev) => ({
      ...prev,
      player: {
        ...prev.player,
        position: {
          x: Math.max(0, Math.min(e.clientX - 30, window.innerWidth - 60)),
          y: prev.player.position.y,
        },
      },
    }));
  }, [gameState.gameStatus]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (gameState.gameStatus !== 'playing') return;
    e.preventDefault();

    const touch = e.touches[0];
    setGameState((prev) => ({
      ...prev,
      player: {
        ...prev.player,
        position: {
          x: Math.max(0, Math.min(touch.clientX - 30, window.innerWidth - 60)),
          y: prev.player.position.y,
        },
      },
    }));
  }, [gameState.gameStatus]);

  const shoot = useCallback(() => {
    if (gameState.gameStatus !== 'playing') return;

    const bullet = {
      id: `bullet-${Date.now()}-${Math.random()}`,
      position: {
        x: gameState.player.position.x + 25,
        y: gameState.player.position.y - 10,
      },
      width: 8,
      height: 20,
      damage: 1,
    };

    setGameState((prev) => ({
      ...prev,
      bullets: [...prev.bullets, bullet],
    }));

    // Play shoot sound
    playSound('shoot');
  }, [gameState.gameStatus, gameState.player.position]);

  const handleClick = useCallback(() => {
    shoot();
  }, [shoot]);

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

  // Auto-shoot every 200ms when playing
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const interval = setInterval(() => {
      shoot();
    }, 200);

    return () => clearInterval(interval);
  }, [gameState.gameStatus, shoot]);

  return (
    <div
      className="w-screen h-screen bg-gradient-to-b from-space-dark via-space-purple to-black overflow-hidden cursor-crosshair"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleClick}
    >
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

import { useEffect, useRef, useCallback } from 'react';
import type { GameState, Enemy, PowerUp } from '../types/game';

interface UseGameLoopProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const useGameLoop = ({ gameState, setGameState }: UseGameLoopProps) => {
  const animationFrameId = useRef<number>(0);
  const lastEnemySpawn = useRef(0);
  const lastPowerUpSpawn = useRef(0);

  const checkCollision = useCallback((obj1: any, obj2: any) => {
    return (
      obj1.position.x < obj2.position.x + obj2.width &&
      obj1.position.x + obj1.width > obj2.position.x &&
      obj1.position.y < obj2.position.y + obj2.height &&
      obj1.position.y + obj1.height > obj2.position.y
    );
  }, []);

  const spawnEnemy = useCallback((timestamp: number): Enemy | null => {
    const spawnRate = Math.max(800, 2000 - gameState.level * 100);

    if (timestamp - lastEnemySpawn.current > spawnRate) {
      lastEnemySpawn.current = timestamp;

      const types: Array<'pumpkin' | 'ghost' | 'skull'> = ['pumpkin', 'ghost', 'skull'];
      const type = types[Math.floor(Math.random() * types.length)];

      const enemy: Enemy = {
        id: `enemy-${Date.now()}-${Math.random()}`,
        position: {
          x: Math.random() * (window.innerWidth - 60),
          y: -60,
        },
        width: 50,
        height: 50,
        velocity: {
          x: 0,
          y: 1 + gameState.level * 0.3,
        },
        type,
        health: type === 'skull' ? 3 : 1,
        points: type === 'skull' ? 30 : type === 'ghost' ? 20 : 10,
      };

      return enemy;
    }

    return null;
  }, [gameState.level]);

  const spawnPowerUp = useCallback((timestamp: number): PowerUp | null => {
    if (timestamp - lastPowerUpSpawn.current > 15000) {
      lastPowerUpSpawn.current = timestamp;

      const types: Array<'health' | 'rapidfire' | 'shield'> = ['health', 'rapidfire', 'shield'];
      const type = types[Math.floor(Math.random() * types.length)];

      return {
        id: `powerup-${Date.now()}`,
        position: {
          x: Math.random() * (window.innerWidth - 40),
          y: -40,
        },
        width: 40,
        height: 40,
        velocity: { x: 0, y: 2 },
        type,
      };
    }

    return null;
  }, []);

  const gameLoop = useCallback((_timestamp: number) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState((prev) => {
      const newState = { ...prev };

      // Move bullets
      newState.bullets = prev.bullets
        .map((bullet) => ({
          ...bullet,
          position: {
            ...bullet.position,
            x: bullet.position.x + (bullet.velocity?.x || 0),
            y: bullet.position.y + (bullet.velocity?.y || -10),
          },
        }))
        .filter((bullet) => bullet.position.y > -50 && bullet.position.x > -50 && bullet.position.x < window.innerWidth + 50);

      // Move enemies
      newState.enemies = prev.enemies
        .map((enemy) => ({
          ...enemy,
          position: {
            ...enemy.position,
            y: enemy.position.y + (enemy.velocity?.y || 2),
          },
        }))
        .filter((enemy) => {
          // Check if enemy hit player
          if (checkCollision(enemy, prev.player)) {
            newState.player = {
              ...newState.player,
              health: Math.max(0, newState.player.health - 20),
            };
            return false;
          }
          return enemy.position.y < window.innerHeight;
        });

      // Move power-ups
      newState.powerUps = prev.powerUps
        .map((powerUp) => ({
          ...powerUp,
          position: {
            ...powerUp.position,
            y: powerUp.position.y + (powerUp.velocity?.y || 2),
          },
        }))
        .filter((powerUp) => {
          // Check if player collected power-up
          if (checkCollision(powerUp, prev.player)) {
            if (powerUp.type === 'health') {
              newState.player = {
                ...newState.player,
                health: Math.min(100, newState.player.health + 30),
              };
            } else if (powerUp.type === 'tripleshot') {
              newState.player = {
                ...newState.player,
                activeWeapon: 'tripleshot',
              };
            } else if (powerUp.type === 'spread') {
              newState.player = {
                ...newState.player,
                activeWeapon: 'spread',
              };
            } else if (powerUp.type === 'laser') {
              newState.player = {
                ...newState.player,
                activeWeapon: 'laser',
              };
            }
            // rapidfire and shield don't change weapon but could add other effects
            return false;
          }
          return powerUp.position.y < window.innerHeight;
        });

      // Check bullet-enemy collisions
      const bulletsToRemove = new Set<string>();
      const enemiesToRemove = new Set<string>();

      newState.bullets.forEach((bullet) => {
        newState.enemies.forEach((enemy) => {
          if (checkCollision(bullet, enemy) && !bulletsToRemove.has(bullet.id)) {
            bulletsToRemove.add(bullet.id);

            const newHealth = enemy.health - bullet.damage;
            if (newHealth <= 0) {
              enemiesToRemove.add(enemy.id);
              newState.score += enemy.points;

              // Level up every 200 points
              if (Math.floor(newState.score / 200) > prev.level - 1) {
                newState.level = Math.floor(newState.score / 200) + 1;
              }
            } else {
              const enemyIndex = newState.enemies.findIndex((e) => e.id === enemy.id);
              if (enemyIndex !== -1) {
                newState.enemies[enemyIndex] = { ...enemy, health: newHealth };
              }
            }
          }
        });
      });

      newState.bullets = newState.bullets.filter((b) => !bulletsToRemove.has(b.id));
      newState.enemies = newState.enemies.filter((e) => !enemiesToRemove.has(e.id));

      // Check game over
      if (newState.player.health <= 0) {
        newState.gameStatus = 'gameover';
        newState.highScore = Math.max(newState.score, newState.highScore);
        localStorage.setItem('highScore', newState.highScore.toString());
      }

      return newState;
    });

    animationFrameId.current = requestAnimationFrame(gameLoop);
  }, [gameState.gameStatus, checkCollision, spawnEnemy, spawnPowerUp, setGameState]);

  useEffect(() => {
    if (gameState.gameStatus === 'playing') {
      animationFrameId.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [gameState.gameStatus, gameLoop]);

  // Separate interval for spawning enemies
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const spawnInterval = setInterval(() => {
      // Boss spawn logic - every 500 points
      const shouldSpawnBoss =
        gameState.score > 0 &&
        gameState.score % 500 === 0 &&
        !gameState.enemies.some((e) => e.isBoss);

      if (shouldSpawnBoss) {
        const bossTypes: Array<'boss-vader' | 'boss-reaper'> = ['boss-vader', 'boss-reaper'];
        const type = bossTypes[Math.floor(Math.random() * bossTypes.length)];

        const boss: Enemy = {
          id: `boss-${Date.now()}`,
          position: {
            x: window.innerWidth / 2 - 60,
            y: -100,
          },
          width: 120,
          height: 120,
          velocity: {
            x: 2,
            y: 0.5,
          },
          type,
          health: 50,
          points: 500,
          isBoss: true,
          attackPattern: 'zigzag',
        };

        setGameState((prev) => ({
          ...prev,
          enemies: [...prev.enemies, boss],
        }));
      } else {
        // Regular enemy spawn
        const types: Array<'pumpkin' | 'ghost' | 'skull' | 'bat' | 'witch'> = [
          'pumpkin',
          'ghost',
          'skull',
          'bat',
          'witch',
        ];
        const type = types[Math.floor(Math.random() * types.length)];

        const healthMap = {
          pumpkin: 1,
          ghost: 1,
          skull: 3,
          bat: 2,
          witch: 4,
        };

        const pointsMap = {
          pumpkin: 10,
          ghost: 20,
          skull: 30,
          bat: 25,
          witch: 40,
        };

        const enemy: Enemy = {
          id: `enemy-${Date.now()}-${Math.random()}`,
          position: {
            x: Math.random() * (window.innerWidth - 60),
            y: -60,
          },
          width: 50,
          height: 50,
          velocity: {
            x: type === 'bat' ? Math.random() * 2 - 1 : 0,
            y: 1 + gameState.level * 0.3,
          },
          type,
          health: healthMap[type],
          points: pointsMap[type],
          attackPattern: type === 'bat' ? 'zigzag' : 'straight',
        };

        setGameState((prev) => ({
          ...prev,
          enemies: [...prev.enemies, enemy],
        }));
      }
    }, Math.max(800, 2000 - gameState.level * 100));

    return () => clearInterval(spawnInterval);
  }, [gameState.gameStatus, gameState.level, setGameState]);

  // Separate interval for spawning power-ups
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const powerUpInterval = setInterval(() => {
      const types: Array<'health' | 'rapidfire' | 'shield' | 'tripleshot' | 'spread' | 'laser'> = [
        'health',
        'rapidfire',
        'shield',
        'tripleshot',
        'spread',
        'laser',
      ];
      const type = types[Math.floor(Math.random() * types.length)];

      const powerUp: PowerUp = {
        id: `powerup-${Date.now()}`,
        position: {
          x: Math.random() * (window.innerWidth - 40),
          y: -40,
        },
        width: 40,
        height: 40,
        velocity: { x: 0, y: 2 },
        type,
      };

      setGameState((prev) => ({
        ...prev,
        powerUps: [...prev.powerUps, powerUp],
      }));
    }, 15000);

    return () => clearInterval(powerUpInterval);
  }, [gameState.gameStatus, setGameState]);

  return null;
};

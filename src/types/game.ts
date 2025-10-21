export interface Position {
  x: number;
  y: number;
}

export interface GameObject {
  id: string;
  position: Position;
  width: number;
  height: number;
  velocity?: Position;
}

export interface Enemy extends GameObject {
  type: 'pumpkin' | 'ghost' | 'skull' | 'bat' | 'witch' | 'boss-vader' | 'boss-reaper';
  health: number;
  points: number;
  isBoss?: boolean;
  attackPattern?: 'straight' | 'zigzag' | 'circle';
}

export interface Bullet extends GameObject {
  damage: number;
}

export interface Player extends GameObject {
  health: number;
  maxHealth: number;
  activeWeapon?: 'normal' | 'tripleshot' | 'spread' | 'laser';
}

export interface PowerUp extends GameObject {
  type: 'health' | 'rapidfire' | 'shield' | 'tripleshot' | 'spread' | 'laser';
}

export interface GameState {
  player: Player;
  enemies: Enemy[];
  bullets: Bullet[];
  powerUps: PowerUp[];
  score: number;
  level: number;
  gameStatus: 'menu' | 'playing' | 'paused' | 'gameover';
  highScore: number;
}

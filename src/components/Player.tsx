import type { Player as PlayerType } from '../types/game';

interface PlayerProps {
  player: PlayerType;
}

export const Player = ({ player }: PlayerProps) => {
  return (
    <div
      className="absolute text-6xl select-none pointer-events-none will-change-transform"
      style={{
        left: player.position.x,
        top: player.position.y,
        transform: 'translateZ(0)', // Hardware acceleration
      }}
    >
      <div className="relative" style={{ transform: 'rotate(-45deg)' }}>
        <div className="animate-pulse">🚀</div>
        <div
          className="absolute inset-0 blur-md opacity-50"
          style={{
            filter: 'blur(8px)',
          }}
        >
          🚀
        </div>
      </div>
    </div>
  );
};

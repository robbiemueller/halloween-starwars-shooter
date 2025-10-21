import { motion } from 'framer-motion';
import type { PowerUp as PowerUpType } from '../types/game';

interface PowerUpProps {
  powerUp: PowerUpType;
}

const powerUpEmojis = {
  health: '❤️',
  rapidfire: '⚡',
  shield: '🛡️',
  tripleshot: '🔱',
  spread: '💫',
  laser: '🔥',
};

export const PowerUp = ({ powerUp }: PowerUpProps) => {
  return (
    <motion.div
      className="absolute text-4xl select-none"
      style={{
        left: powerUp.position.x,
        top: powerUp.position.y,
      }}
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 360],
      }}
      transition={{
        scale: { duration: 1, repeat: Infinity },
        rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
      }}
    >
      {powerUpEmojis[powerUp.type]}
    </motion.div>
  );
};

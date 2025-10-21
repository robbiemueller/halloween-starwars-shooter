import { motion } from 'framer-motion';
import type { Player as PlayerType } from '../types/game';

interface PlayerProps {
  player: PlayerType;
}

export const Player = ({ player }: PlayerProps) => {
  return (
    <motion.div
      className="absolute text-6xl select-none cursor-pointer"
      style={{
        left: player.position.x,
        top: player.position.y,
      }}
      animate={{
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 0.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      🚀
    </motion.div>
  );
};

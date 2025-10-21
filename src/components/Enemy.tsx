import { motion } from 'framer-motion';
import type { Enemy as EnemyType } from '../types/game';

interface EnemyProps {
  enemy: EnemyType;
}

const enemyEmojis = {
  pumpkin: '🎃',
  ghost: '👻',
  skull: '💀',
};

export const Enemy = ({ enemy }: EnemyProps) => {
  return (
    <motion.div
      className="absolute text-5xl select-none"
      style={{
        left: enemy.position.x,
        top: enemy.position.y,
      }}
      initial={{ scale: 0, rotate: 0 }}
      animate={{
        scale: 1,
        rotate: enemy.type === 'ghost' ? [0, 10, -10, 0] : 0
      }}
      transition={{
        scale: { duration: 0.3 },
        rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
      }}
    >
      {enemyEmojis[enemy.type]}
      {enemy.health > 1 && (
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          {enemy.health}
        </div>
      )}
    </motion.div>
  );
};

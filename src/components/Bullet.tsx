import { motion } from 'framer-motion';
import type { Bullet as BulletType } from '../types/game';

interface BulletProps {
  bullet: BulletType;
}

export const Bullet = ({ bullet }: BulletProps) => {
  return (
    <motion.div
      className="absolute"
      style={{
        left: bullet.position.x,
        top: bullet.position.y,
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
    >
      <div className="w-2 h-4 bg-gradient-to-t from-yellow-400 to-orange-500 rounded-full glow-yellow"></div>
    </motion.div>
  );
};

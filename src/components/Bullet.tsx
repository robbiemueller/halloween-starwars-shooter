import { motion } from 'framer-motion';
import type { Bullet as BulletType } from '../types/game';

interface BulletProps {
  bullet: BulletType;
}

export const Bullet = ({ bullet }: BulletProps) => {
  // Detect laser bullets by their larger size
  const isLaser = bullet.width > 10 || bullet.height > 30;

  return (
    <motion.div
      className="absolute will-change-transform"
      style={{
        left: bullet.position.x,
        top: bullet.position.y,
        transform: 'translateZ(0)', // Hardware acceleration
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ duration: 0.1 }}
    >
      {isLaser ? (
        <div className="relative">
          <div
            className="bg-gradient-to-t from-red-600 via-orange-400 to-yellow-200 rounded-full shadow-2xl"
            style={{ width: bullet.width, height: bullet.height }}
          ></div>
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-red-500 to-yellow-300 rounded-full blur-md"
            animate={{
              opacity: [0.7, 1, 0.7],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      ) : (
        <div className="relative">
          <div className="w-2 h-6 bg-gradient-to-t from-halloween-orange via-yellow-400 to-white rounded-full shadow-lg"></div>
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-halloween-orange to-yellow-400 rounded-full blur-sm"
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      )}
    </motion.div>
  );
};

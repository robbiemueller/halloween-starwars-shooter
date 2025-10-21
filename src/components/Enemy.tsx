import { motion } from 'framer-motion';
import type { Enemy as EnemyType } from '../types/game';

interface EnemyProps {
  enemy: EnemyType;
}

const enemyEmojis = {
  pumpkin: '🎃',
  ghost: '👻',
  skull: '💀',
  bat: '🦇',
  witch: '🧙',
  'boss-vader': '👾',
  'boss-reaper': '☠️',
};

export const Enemy = ({ enemy }: EnemyProps) => {
  const isBoss = enemy.isBoss || false;
  const size = isBoss ? 'text-8xl' : enemy.type === 'skull' || enemy.type === 'witch' ? 'text-6xl' : 'text-5xl';

  return (
    <motion.div
      className="absolute select-none will-change-transform"
      style={{
        left: enemy.position.x,
        top: enemy.position.y,
        transform: 'translateZ(0)',
        zIndex: isBoss ? 100 : 50,
      }}
      initial={{ scale: 0, rotate: -180 }}
      animate={{
        scale: 1,
        rotate: enemy.type === 'ghost' || enemy.type === 'bat' ? [0, 10, -10, 0] : 0,
      }}
      transition={{
        scale: { duration: isBoss ? 0.6 : 0.3, ease: 'backOut' },
        rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <div className="relative">
        {isBoss && (
          <>
            {/* Boss warning indicator */}
            <motion.div
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-red-500 text-2xl font-bold title-text whitespace-nowrap"
              animate={{
                opacity: [1, 0.5, 1],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              ⚠️ BOSS ⚠️
            </motion.div>

            {/* Boss glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background: 'radial-gradient(circle, rgba(255,0,0,0.4) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </>
        )}

        <motion.div
          className={size}
          animate={
            isBoss
              ? {
                  scale: [1, 1.05, 1],
                  filter: [
                    'drop-shadow(0 0 10px rgba(255,0,0,0.8))',
                    'drop-shadow(0 0 20px rgba(255,0,0,1))',
                    'drop-shadow(0 0 10px rgba(255,0,0,0.8))',
                  ],
                }
              : {}
          }
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          {enemyEmojis[enemy.type]}
        </motion.div>

        {enemy.health > 1 && (
          <motion.div
            className={`absolute ${
              isBoss ? '-top-6' : '-top-3'
            } left-1/2 transform -translate-x-1/2 bg-gradient-to-r ${
              isBoss ? 'from-red-700 to-red-500' : 'from-red-600 to-red-500'
            } text-white ${
              isBoss ? 'text-base px-4 py-2' : 'text-sm px-3 py-1'
            } font-bold rounded-full border-2 border-white shadow-lg`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            {isBoss ? `${enemy.health} HP` : enemy.health}
          </motion.div>
        )}

        {/* Special effect for witch */}
        {enemy.type === 'witch' && (
          <motion.div
            className="absolute -top-2 -right-2 text-2xl"
            animate={{
              rotate: [0, 360],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            ✨
          </motion.div>
        )}

        {/* Special effect for bat */}
        {enemy.type === 'bat' && (
          <motion.div
            className="absolute inset-0"
            animate={{
              x: [-2, 2, -2],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
            }}
          />
        )}
      </div>
    </motion.div>
  );
};

import { motion, AnimatePresence } from 'framer-motion';

interface HUDProps {
  score: number;
  level: number;
  health: number;
  maxHealth: number;
  highScore: number;
  activeWeapon?: 'normal' | 'tripleshot' | 'spread' | 'laser';
}

export const HUD = ({ score, level, health, maxHealth, highScore, activeWeapon }: HUDProps) => {
  const healthPercentage = (health / maxHealth) * 100;
  const healthColor = healthPercentage > 60 ? 'from-green-500 to-emerald-400' :
                      healthPercentage > 30 ? 'from-yellow-500 to-orange-400' :
                      'from-red-600 to-red-400';

  const weaponDisplay = {
    normal: { emoji: '🔫', name: 'Normal' },
    tripleshot: { emoji: '🔱', name: 'Triple Shot' },
    spread: { emoji: '💫', name: 'Spread' },
    laser: { emoji: '🔥', name: 'Laser' },
  };

  return (
    <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-start z-10 pointer-events-none">
      {/* Score and Level Panel - Modern Design */}
      <div className="space-y-2 bg-gradient-to-br from-black/70 to-black/50 backdrop-blur-lg rounded-xl p-3 sm:p-4 border border-orange-400/50 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={score}
            className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-300 via-orange-400 to-orange-500 bg-clip-text text-transparent title-text"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(255, 140, 0, 0.5))',
            }}
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, type: 'spring' }}
          >
            {score.toLocaleString()}
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-bold game-text">
          <span className="text-lg sm:text-xl">🎯</span>
          <span className="text-orange-300">Level {level}</span>
        </div>
        {highScore > 0 && (
          <div className="text-xs sm:text-sm text-gray-400 game-text flex items-center gap-1.5">
            <span>👑</span>
            <span>{highScore.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Health and Weapon Panel - Modern Design */}
      <div className="space-y-2 bg-gradient-to-br from-black/70 to-black/50 backdrop-blur-lg rounded-xl p-3 sm:p-4 border border-orange-400/50 shadow-2xl min-w-[180px] sm:min-w-[220px]">
        {/* Active Weapon Display */}
        {activeWeapon && activeWeapon !== 'normal' && (
          <div className="mb-2 pb-2 border-b border-orange-400/30">
            <motion.div
              className="flex items-center gap-2 text-sm sm:text-base font-bold game-text"
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, type: 'spring' }}
            >
              <span className="text-lg sm:text-xl">{weaponDisplay[activeWeapon].emoji}</span>
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                {weaponDisplay[activeWeapon].name}
              </span>
            </motion.div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-sm sm:text-base font-bold text-white game-text flex items-center gap-1.5">
            <span className="text-lg sm:text-xl">❤️</span>
            <span>Health</span>
          </div>
          <div className="text-sm sm:text-base font-bold text-white game-text">
            {health}/{maxHealth}
          </div>
        </div>
        <div className="w-full h-3 sm:h-4 bg-gray-900/90 rounded-full overflow-hidden border border-gray-600/50 relative shadow-inner">
          <motion.div
            className={`h-full bg-gradient-to-r ${healthColor} relative overflow-hidden shadow-lg`}
            initial={{ width: `${healthPercentage}%` }}
            animate={{ width: `${healthPercentage}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>
        </div>
        {healthPercentage <= 30 && (
          <motion.div
            className="text-[10px] sm:text-xs text-red-400 game-text font-bold text-center"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            ⚠️ LOW HEALTH ⚠️
          </motion.div>
        )}
      </div>
    </div>
  );
};

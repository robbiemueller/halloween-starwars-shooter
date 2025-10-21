import { motion } from 'framer-motion';
import { SynthwaveBackground } from './SynthwaveBackground';

interface MenuProps {
  onStart: () => void;
}

export const Menu = ({ onStart }: MenuProps) => {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SynthwaveBackground />

      {/* Halloween Synthwave Full Moon */}
      <motion.div
        className="absolute top-10 sm:top-16 right-8 sm:right-20 z-0 pointer-events-none"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.5, type: 'spring' }}
      >
        <motion.div
          className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full"
          style={{
            filter: 'blur(0px)',
          }}
          animate={{
            filter: [
              'drop-shadow(0 0 30px rgba(255, 140, 0, 0.5)) drop-shadow(0 0 60px rgba(255, 102, 0, 0.3))',
              'drop-shadow(0 0 50px rgba(255, 140, 0, 0.7)) drop-shadow(0 0 90px rgba(255, 102, 0, 0.4))',
              'drop-shadow(0 0 30px rgba(255, 140, 0, 0.5)) drop-shadow(0 0 60px rgba(255, 102, 0, 0.3))',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-200 via-orange-300 to-orange-400 relative overflow-hidden shadow-inner">
            {/* Moon craters/texture */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-4 left-6 w-8 h-8 rounded-full bg-orange-500/40 blur-sm"></div>
              <div className="absolute bottom-8 right-4 w-12 h-12 rounded-full bg-orange-500/30 blur-sm"></div>
              <div className="absolute top-1/2 left-1/4 w-6 h-6 rounded-full bg-orange-600/40 blur-sm"></div>
            </div>
            {/* Bats flying across moon */}
            <motion.div
              className="absolute top-1/3 text-2xl"
              animate={{ x: [-20, 160], y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              🦇
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4 max-h-screen overflow-hidden py-4">
        {/* Title - Jason's Halloween Star Wars - MAIN FOCUS */}
        <motion.div
          className="mb-2"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, type: 'spring', bounce: 0.4 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold title-text text-center">
            <div className="flex flex-col items-center gap-1">
              {/* Emojis without glow */}
              <div className="flex items-center gap-3">
                <span className="text-5xl sm:text-6xl md:text-8xl">🎃</span>
                <motion.span
                  style={{
                    background: 'linear-gradient(to bottom, #ff8c00, #ff6600, #ff4500)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3))',
                  }}
                  animate={{
                    filter: [
                      'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255, 140, 0, 0.4))',
                      'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 35px rgba(255, 140, 0, 0.6))',
                      'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255, 140, 0, 0.4))',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  JASON'S
                </motion.span>
                <span className="text-5xl sm:text-6xl md:text-8xl">🎃</span>
              </div>
              <motion.span
                className="text-4xl sm:text-5xl md:text-6xl"
                style={{
                  background: 'linear-gradient(to bottom, #ff8c00, #ff6600, #ff4500)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3))',
                }}
                animate={{
                  filter: [
                    'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255, 140, 0, 0.4))',
                    'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 35px rgba(255, 140, 0, 0.6))',
                    'drop-shadow(0 0 1px rgba(0,0,0,0.5)) drop-shadow(0 1px 2px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255, 140, 0, 0.4))',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                HALLOWEEN STAR WARS
              </motion.span>
            </div>
          </h1>
        </motion.div>

        {/* Compact Controls - Better spacing */}
        <motion.div
          className="mb-4 text-sm sm:text-base text-white/90 game-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
            <span className="flex items-center gap-1.5">
              <span className="text-xl">🖱️</span>
              <span>Mouse/Touch</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-xl">⌨️</span>
              <span>Arrow Keys</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-xl">🔫</span>
              <span>Hold to Shoot</span>
            </span>
          </div>
        </motion.div>

        {/* Enemy Showcase - Better spacing and layout */}
        <motion.div
          className="mb-4 max-w-4xl w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <h4 className="text-lg sm:text-xl font-bold text-halloween-yellow title-text text-center mb-3">
            ENEMIES
          </h4>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 sm:gap-3">
            {/* Pumpkin */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-halloween-orange/40 rounded-xl p-2.5 text-center hover:bg-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 102, 0, 0.7)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🎃</div>
              <div className="text-xs text-halloween-yellow game-text font-bold">Pumpkin</div>
              <div className="text-[10px] text-white/60 mt-0.5">10 pts</div>
            </motion.div>

            {/* Ghost */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-purple-500/40 rounded-xl p-2.5 text-center hover:bg-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(168, 85, 247, 0.7)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-3xl sm:text-4xl mb-1">👻</div>
              <div className="text-xs text-halloween-yellow game-text font-bold">Ghost</div>
              <div className="text-[10px] text-white/60 mt-0.5">20 pts</div>
            </motion.div>

            {/* Skull */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-red-500/40 rounded-xl p-2.5 text-center hover:bg-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(239, 68, 68, 0.7)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-3xl sm:text-4xl mb-1">💀</div>
              <div className="text-xs text-halloween-yellow game-text font-bold">Skull</div>
              <div className="text-[10px] text-white/60 mt-0.5">30 pts • 3 HP</div>
            </motion.div>

            {/* Bat */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-gray-500/40 rounded-xl p-2.5 text-center hover:bg-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(107, 114, 128, 0.7)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🦇</div>
              <div className="text-xs text-halloween-yellow game-text font-bold">Bat</div>
              <div className="text-[10px] text-white/60 mt-0.5">25 pts</div>
            </motion.div>

            {/* Witch */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-purple-400/40 rounded-xl p-2.5 text-center hover:bg-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(192, 132, 252, 0.7)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🧙</div>
              <div className="text-xs text-halloween-yellow game-text font-bold">Witch</div>
              <div className="text-[10px] text-white/60 mt-0.5">40 pts • 4 HP</div>
            </motion.div>

            {/* Boss Vader */}
            <motion.div
              className="bg-gradient-to-br from-red-900/30 to-black/30 backdrop-blur-sm border border-red-500/50 rounded-xl p-2.5 text-center hover:from-red-900/40 hover:to-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(239, 68, 68, 0.9)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-4xl sm:text-5xl mb-1">👾</div>
              <div className="text-xs text-red-400 game-text font-bold">VADER</div>
              <div className="text-[10px] text-red-300 mt-0.5">BOSS • 500</div>
            </motion.div>

            {/* Boss Reaper */}
            <motion.div
              className="bg-gradient-to-br from-red-900/30 to-black/30 backdrop-blur-sm border border-red-500/50 rounded-xl p-2.5 text-center hover:from-red-900/40 hover:to-black/40 transition-colors"
              whileHover={{ scale: 1.05, borderColor: 'rgba(239, 68, 68, 0.9)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="text-4xl sm:text-5xl mb-1">☠️</div>
              <div className="text-xs text-red-400 game-text font-bold">REAPER</div>
              <div className="text-[10px] text-red-300 mt-0.5">BOSS • 500</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Power-ups - Refined spacing */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          <div className="grid grid-cols-3 gap-4 sm:gap-5 justify-items-center max-w-lg mx-auto">
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">❤️</div>
              <div className="text-xs text-white/70 game-text">Health</div>
            </motion.div>
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0.2,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">⚡</div>
              <div className="text-xs text-white/70 game-text">Rapid Fire</div>
            </motion.div>
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0.4,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🛡️</div>
              <div className="text-xs text-white/70 game-text">Shield</div>
            </motion.div>
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0.6,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🔱</div>
              <div className="text-xs text-white/70 game-text">Triple Shot</div>
            </motion.div>
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0.8,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">💫</div>
              <div className="text-xs text-white/70 game-text">Spread</div>
            </motion.div>
            <motion.div
              className="text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 1.0,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl sm:text-4xl mb-1">🔥</div>
              <div className="text-xs text-white/70 game-text">Laser</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Start Button - Sleek and modern */}
        <motion.button
          onClick={onStart}
          className="modern-button px-10 sm:px-14 py-3.5 sm:py-4 text-xl sm:text-2xl md:text-3xl font-bold text-white bg-gradient-to-r from-halloween-orange to-red-600 rounded-xl border-2 border-halloween-yellow cursor-pointer shadow-2xl relative overflow-hidden"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.6, type: 'spring', stiffness: 200, damping: 15 }}
          whileHover={{
            scale: 1.08,
            boxShadow: '0 0 50px rgba(255, 102, 0, 0.9), 0 0 100px rgba(255, 102, 0, 0.5)',
          }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
          <span className="relative z-10 title-text">START GAME</span>
        </motion.button>

      </div>

      {/* Jason's dedication - Bottom of screen */}
      <motion.div
        className="absolute bottom-6 left-0 right-0 z-20 flex justify-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <motion.div
          className="text-lg sm:text-xl md:text-2xl font-bold text-center px-5 py-2 bg-gradient-to-r from-pink-500/20 to-purple-600/20 border-2 border-pink-400 rounded-full backdrop-blur-sm"
          style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
          animate={{
            borderColor: [
              'rgba(236, 72, 153, 0.6)',
              'rgba(168, 85, 247, 0.8)',
              'rgba(236, 72, 153, 0.6)',
            ],
            boxShadow: [
              '0 0 15px rgba(236, 72, 153, 0.5)',
              '0 0 30px rgba(168, 85, 247, 0.7)',
              '0 0 15px rgba(236, 72, 153, 0.5)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            Made with ❤️ for Jason
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

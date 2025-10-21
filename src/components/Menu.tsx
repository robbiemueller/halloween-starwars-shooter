import { motion } from 'framer-motion';

interface MenuProps {
  onStart: () => void;
}

export const Menu = ({ onStart }: MenuProps) => {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-90 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h1
        className="text-7xl font-bold text-halloween-orange game-text glow-yellow mb-8"
        animate={{
          scale: [1, 1.1, 1],
          textShadow: [
            '0 0 20px rgba(255, 170, 0, 0.5)',
            '0 0 40px rgba(255, 170, 0, 0.8)',
            '0 0 20px rgba(255, 170, 0, 0.5)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🎃 HALLOWEEN STAR WARS 🎃
      </motion.h1>

      <motion.h2
        className="text-4xl font-bold text-halloween-yellow game-text mb-12"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Space Shooter
      </motion.h2>

      <div className="text-2xl text-white game-text mb-8 text-center space-y-3">
        <p>🚀 Move with mouse or touch</p>
        <p>🔫 Click or tap to shoot</p>
        <p>🎯 Destroy enemies and collect power-ups!</p>
      </div>

      <div className="text-xl text-halloween-yellow game-text mb-12 text-center space-y-2">
        <p>🎃 Pumpkin: 10 points</p>
        <p>👻 Ghost: 20 points</p>
        <p>💀 Skull Boss: 30 points (3 hits!)</p>
        <p className="mt-4">❤️ Health • ⚡ Rapid Fire • 🛡️ Shield</p>
      </div>

      <motion.button
        onClick={onStart}
        className="px-12 py-6 text-3xl font-bold text-white bg-halloween-orange rounded-lg border-4 border-halloween-yellow glow-orange cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            '0 0 20px rgba(255, 102, 0, 0.5)',
            '0 0 40px rgba(255, 102, 0, 0.8)',
            '0 0 20px rgba(255, 102, 0, 0.5)',
          ],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        START GAME
      </motion.button>

      <motion.div
        className="mt-8 text-lg text-gray-400"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Made with ❤️ for a 6-year-old Star Wars fan
      </motion.div>
    </motion.div>
  );
};

import { motion } from 'framer-motion';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export const GameOver = ({ score, highScore, onRestart }: GameOverProps) => {
  const isNewHighScore = score >= highScore;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-95 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.h1
        className="text-8xl font-bold text-red-600 game-text mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, -5, 5, -5, 0] }}
        transition={{ scale: { duration: 0.5 }, rotate: { duration: 0.5, delay: 0.5 } }}
      >
        GAME OVER
      </motion.h1>

      {isNewHighScore && (
        <motion.div
          className="text-5xl font-bold text-halloween-yellow game-text glow-yellow mb-6"
          initial={{ scale: 0 }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 0.5, repeat: Infinity },
            rotate: { duration: 2, repeat: Infinity },
          }}
        >
          🎉 NEW HIGH SCORE! 🎉
        </motion.div>
      )}

      <motion.div
        className="text-6xl font-bold text-halloween-orange game-text mb-4"
        initial={{ x: -1000 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.3, type: 'spring' }}
      >
        Your Score: {score}
      </motion.div>

      <motion.div
        className="text-3xl text-halloween-yellow game-text mb-12"
        initial={{ x: 1000 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.5, type: 'spring' }}
      >
        High Score: {highScore}
      </motion.div>

      <div className="space-y-4 mb-8 text-2xl text-white game-text text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {score >= 500 ? '🏆 Amazing job, Space Warrior!' :
           score >= 300 ? '⭐ Great shooting, young Jedi!' :
           score >= 100 ? '🎃 Good effort, keep practicing!' :
           '👻 Try again, you can do better!'}
        </motion.p>
      </div>

      <motion.button
        onClick={onRestart}
        className="px-12 py-6 text-3xl font-bold text-white bg-halloween-orange rounded-lg border-4 border-halloween-yellow glow-orange cursor-pointer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        PLAY AGAIN
      </motion.button>
    </motion.div>
  );
};

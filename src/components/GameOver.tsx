import { motion } from 'framer-motion';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export const GameOver = ({ score, highScore, onRestart }: GameOverProps) => {
  const isNewHighScore = score >= highScore;

  const getMessage = () => {
    if (score >= 500) return { emoji: '🏆', text: 'LEGENDARY!', subtext: 'You are a true Space Warrior!' };
    if (score >= 300) return { emoji: '⭐', text: 'AMAZING!', subtext: 'Great shooting, young Jedi!' };
    if (score >= 100) return { emoji: '🎃', text: 'GOOD JOB!', subtext: 'Keep practicing!' };
    return { emoji: '👻', text: 'NICE TRY!', subtext: 'You can do better!' };
  };

  const message = getMessage();

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black/95 via-red-900/30 to-black/95 z-50 backdrop-blur-md px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="bg-black/60 backdrop-blur-xl rounded-3xl border-4 border-red-500/50 p-8 sm:p-12 max-w-2xl w-full shadow-2xl"
        initial={{ scale: 0.5, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-red-500 title-text mb-6 text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            textShadow: '4px 4px 0 rgba(0, 0, 0, 1), 0 0 30px rgba(255, 0, 0, 0.8)',
          }}
        >
          GAME OVER
        </motion.h1>

        {isNewHighScore && (
          <motion.div
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-halloween-yellow title-text glow-yellow mb-8 text-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: 1,
              rotate: 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15,
              delay: 0.4,
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              🎉 NEW HIGH SCORE! 🎉
            </motion.div>
          </motion.div>
        )}

        <motion.div
          className="space-y-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-black/40 rounded-2xl p-6 border-2 border-halloween-orange/30">
            <div className="text-lg sm:text-xl text-gray-400 game-text mb-2">Your Score</div>
            <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-halloween-orange title-text glow-yellow">
              {score.toLocaleString()}
            </div>
          </div>

          <div className="bg-black/40 rounded-2xl p-6 border-2 border-halloween-yellow/30">
            <div className="text-lg sm:text-xl text-gray-400 game-text mb-2">High Score</div>
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-halloween-yellow title-text">
              {highScore.toLocaleString()}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="text-center mb-8 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-5xl sm:text-6xl mb-3">{message.emoji}</div>
          <div className="text-3xl sm:text-4xl font-bold text-white title-text glow-yellow">
            {message.text}
          </div>
          <div className="text-lg sm:text-xl text-gray-300 game-text">
            {message.subtext}
          </div>
        </motion.div>

        <motion.button
          onClick={onRestart}
          className="modern-button w-full px-8 sm:px-12 py-4 sm:py-6 text-2xl sm:text-3xl md:text-4xl font-bold text-white bg-gradient-to-r from-halloween-orange to-red-600 rounded-2xl border-4 border-halloween-yellow glow-orange cursor-pointer shadow-2xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 15 }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px rgba(255, 102, 0, 0.8), 0 0 80px rgba(255, 102, 0, 0.4)',
          }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">PLAY AGAIN</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

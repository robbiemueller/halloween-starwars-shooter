import { motion } from 'framer-motion';

interface HUDProps {
  score: number;
  level: number;
  health: number;
  maxHealth: number;
  highScore: number;
}

export const HUD = ({ score, level, health, maxHealth, highScore }: HUDProps) => {
  const healthPercentage = (health / maxHealth) * 100;

  return (
    <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10 pointer-events-none">
      <div className="space-y-2">
        <motion.div
          className="text-4xl font-bold text-halloween-yellow game-text glow-yellow"
          key={score}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.2 }}
        >
          Score: {score}
        </motion.div>
        <div className="text-2xl font-bold text-halloween-orange game-text">
          Level: {level}
        </div>
        <div className="text-xl text-gray-300 game-text">
          High Score: {highScore}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xl font-bold text-white game-text">Health</div>
        <div className="w-48 h-6 bg-gray-800 rounded-full overflow-hidden border-2 border-halloween-orange">
          <motion.div
            className="h-full bg-gradient-to-r from-red-600 to-green-500"
            style={{ width: `${healthPercentage}%` }}
            animate={{ width: `${healthPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="text-lg text-center text-white game-text">
          {health} / {maxHealth}
        </div>
      </div>
    </div>
  );
};

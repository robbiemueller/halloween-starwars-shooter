import { motion } from 'framer-motion';
import { useMemo } from 'react';

export const StarField = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      layer: Math.random() > 0.5 ? 'far' : 'near', // Parallax layers
    }));
  }, []);

  // Shooting stars
  const shootingStars = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      id: `shooting-${i}`,
      startX: Math.random() * 100,
      startY: Math.random() * 50,
      delay: i * 8,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Regular stars with parallax */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.layer === 'far' ? 0.3 : 0.8,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{
            left: `${star.startX}%`,
            top: `${star.startY}%`,
          }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, 300],
            y: [0, 200],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: star.delay,
            repeatDelay: 10,
            ease: 'easeOut',
          }}
        >
          <div className="relative">
            <div className="w-1 h-1 bg-white rounded-full" />
            <motion.div
              className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-white to-transparent"
              style={{ width: 60 }}
            />
          </div>
        </motion.div>
      ))}

      {/* Nebula clouds */}
      <motion.div
        className="absolute w-full h-full"
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="absolute top-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"
          style={{ filter: 'blur(100px)' }}
        />
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl"
          style={{ filter: 'blur(100px)' }}
        />
      </motion.div>
    </div>
  );
};

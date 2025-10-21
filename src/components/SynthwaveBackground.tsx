import { motion } from 'framer-motion';
import { useMemo } from 'react';

export const SynthwaveBackground = () => {
  // Generate grid lines
  const gridLines = useMemo(() => {
    const vertical = Array.from({ length: 20 }, (_, i) => ({
      id: `v-${i}`,
      x: (i * 100) / 20,
    }));
    const horizontal = Array.from({ length: 15 }, (_, i) => ({
      id: `h-${i}`,
      y: 50 + (i * 50) / 15,
    }));
    return { vertical, horizontal };
  }, []);

  // Generate floating pumpkins
  const floatingElements = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      emoji: ['🎃', '👻', '💀', '🌙', '⭐'][i % 5],
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      delay: i * 0.5,
      duration: 4 + Math.random() * 3,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0a0a1f 0%, #1a0033 20%, #2d1b69 40%, #ff6600 70%, #ff00ff 100%)',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '0% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
      />

      {/* Background PNG Image Layer */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/background.png)',
          backgroundSize: '100% auto',
          backgroundPosition: 'center center',
          opacity: 0.3,
        }}
      />

      {/* Animated circles */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,102,0,0.3) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,0,255,0.3) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Synthwave grid perspective */}
      <div className="absolute inset-0" style={{ perspective: '1000px' }}>
        <motion.div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: '60%',
            transformStyle: 'preserve-3d',
            transform: 'rotateX(60deg)',
            transformOrigin: 'bottom',
          }}
        >
          {/* Vertical grid lines */}
          {gridLines.vertical.map((line) => (
            <motion.div
              key={line.id}
              className="absolute bottom-0 w-px bg-gradient-to-t from-halloween-orange/50 via-purple-500/30 to-transparent"
              style={{
                left: `${line.x}%`,
                height: '100%',
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Horizontal grid lines */}
          {gridLines.horizontal.map((line, index) => (
            <motion.div
              key={line.id}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
              style={{
                bottom: `${line.y}%`,
              }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.1,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Animated scan lines */}
          <motion.div
            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-halloween-orange to-transparent"
            style={{
              boxShadow: '0 0 20px rgba(255,102,0,0.8)',
            }}
            animate={{
              bottom: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>
      </div>

      {/* Floating themed elements */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute text-4xl opacity-20"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: 'easeInOut',
          }}
        >
          {element.emoji}
        </motion.div>
      ))}

      {/* Light rays */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 5 }, (_, i) => (
          <motion.div
            key={`ray-${i}`}
            className="absolute top-0 w-1 h-full origin-top"
            style={{
              left: `${20 + i * 15}%`,
              background: 'linear-gradient(180deg, rgba(255,170,0,0.2) 0%, transparent 100%)',
              transform: 'rotate(-10deg)',
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />
    </div>
  );
};

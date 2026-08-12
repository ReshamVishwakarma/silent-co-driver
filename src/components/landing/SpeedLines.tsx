import React from 'react';
import { motion } from 'framer-motion';

interface SpeedLinesProps {
  isAccelerating?: boolean;
}

export const SpeedLines: React.FC<SpeedLinesProps> = ({ isAccelerating = false }) => {
  // Generate set of horizontal and radial speed lines
  const lineCount = isAccelerating ? 24 : 12;

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {Array.from({ length: lineCount }).map((_, i) => {
        const top = Math.random() * 100;
        const width = isAccelerating ? Math.random() * 300 + 200 : Math.random() * 150 + 50;
        const duration = isAccelerating ? Math.random() * 0.4 + 0.2 : Math.random() * 1.5 + 0.8;
        const delay = Math.random() * 1;
        const opacity = isAccelerating ? Math.random() * 0.8 + 0.2 : Math.random() * 0.2 + 0.05;

        return (
          <motion.div
            key={i}
            className="absolute h-[1px] bg-gradient-to-r from-transparent via-white/80 to-racing-red/60"
            style={{
              top: `${top}%`,
              width: `${width}px`,
              left: `-20%`,
            }}
            animate={{
              x: ['0vw', '130vw'],
              opacity: [0, opacity, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: 'linear',
            }}
          />
        );
      })}
    </div>
  );
};

export default SpeedLines;

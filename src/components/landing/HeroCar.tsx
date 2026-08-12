import React from 'react';
import { motion } from 'framer-motion';

interface HeroCarProps {
  isAccelerating?: boolean;
}

export const HeroCar: React.FC<HeroCarProps> = ({ isAccelerating = false }) => {
  return (
    <div className="relative w-full max-w-5xl h-[340px] md:h-[480px] flex items-center justify-center pointer-events-none z-10 my-2 md:my-0">
      {/* 1. Ambient Diffuse LED Glow Halo Behind Car */}
      <motion.div
        className="absolute w-[500px] h-[260px] rounded-full bg-racing-red/20 blur-[90px]"
        animate={
          isAccelerating
            ? { scale: [1, 2.5, 4], opacity: [0.3, 0.9, 1] }
            : { scale: [0.95, 1.1, 0.95], opacity: [0.25, 0.45, 0.25] }
        }
        transition={
          isAccelerating
            ? { duration: 1.8, ease: 'easeIn' }
            : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* 2. Heat Haze / Ground Shadow Distortion */}
      <div className="absolute bottom-4 w-3/4 h-12 bg-black/80 blur-xl rounded-full transform scale-y-50" />

      {/* 3. Main F1 Car Perspective Render with Dynamic Motion */}
      <motion.div
        className="relative z-10 w-full h-full flex items-center justify-center"
        initial={{ scale: 0.65, y: 40, opacity: 0 }}
        animate={
          isAccelerating
            ? {
                scale: [1, 1.8, 4.5],
                y: [0, -20, -100],
                opacity: [1, 1, 0],
                filter: [
                  'brightness(1) contrast(1.1) blur(0px)',
                  'brightness(1.5) contrast(1.3) blur(2px)',
                  'brightness(2.5) contrast(1.8) blur(8px)',
                ],
              }
            : {
                scale: [0.88, 1, 0.96],
                y: [0, -6, 0],
                opacity: 1,
                filter: 'brightness(1.1) contrast(1.15)',
              }
        }
        transition={
          isAccelerating
            ? { duration: 2.2, ease: [0.6, 0.05, -0.01, 0.9] }
            : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Car Image with F1 aerodynamic lighting */}
        <div className="relative group max-w-4xl w-full">
          <img
            src="/f1_car.jpg"
            alt="Formula 1 Race Car POV"
            className="w-full h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] rounded-lg clip-corner-br border border-white/10"
          />

          {/* Dynamic Laser Telemetry Lines on Car Surface */}
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-transparent opacity-40" />

          {/* Front Wing Headlight Lens Flares */}
          <motion.div
            className="absolute top-[48%] left-[28%] w-6 h-6 rounded-full bg-racing-red/80 blur-md"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-[48%] right-[28%] w-6 h-6 rounded-full bg-racing-red/80 blur-md"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default HeroCar;

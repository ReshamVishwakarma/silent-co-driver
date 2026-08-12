import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from '../common/Icons';

interface StartButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const StartButton: React.FC<StartButtonProps> = ({ onClick, disabled = false }) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      className="group relative inline-flex items-center gap-4 px-8 py-4 bg-carbon-900 border-2 border-racing-red/60 hover:border-racing-red text-white font-mono clip-corner-br shadow-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-racing-red/80 focus:ring-offset-2 focus:ring-offset-carbon-950 disabled:opacity-50 cursor-pointer z-30"
    >
      {/* Background Red Illumination on Hover */}
      <div className="absolute inset-0 bg-racing-red/10 group-hover:bg-racing-red/25 transition-all duration-300 pointer-events-none" />

      {/* Left Telemetry Dot */}
      <span className="w-2.5 h-2.5 bg-racing-red group-hover:bg-white animate-pulse" />

      {/* Primary CTA Label */}
      <span className="font-heading font-black text-lg md:text-xl tracking-wider text-white uppercase group-hover:text-racing-red transition-colors duration-200">
        INITIALIZE RACE ANALYSIS
      </span>

      {/* Animated Arrow Icon */}
      <motion.div
        className="text-racing-red group-hover:text-white"
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ArrowRight className="w-6 h-6" />
      </motion.div>

      {/* Technical HUD Corner Accent Lines */}
      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-racing-red" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-racing-red" />
    </motion.button>
  );
};

export default StartButton;

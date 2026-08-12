import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicTransitionProps {
  isActive: boolean;
  onComplete: () => void;
}

export const CinematicTransition: React.FC<CinematicTransitionProps> = ({ isActive, onComplete }) => {
  useEffect(() => {
    if (isActive) {
      // Guaranteed timer fallback to ensure navigation always fires reliably
      const timer = setTimeout(() => {
        onComplete();
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Phase 1: High Velocity Red Blur Layer */}
          <motion.div
            className="absolute inset-0 bg-racing-red"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0.9, 0] }}
            transition={{ duration: 1.6, times: [0, 0.4, 0.8, 1] }}
          />

          {/* Phase 2: Warp Tunnel Speed Lines Flash */}
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-racing-red to-carbon-950"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 2.5, 4] }}
            transition={{ duration: 1.5, delay: 0.2, ease: 'easeIn' }}
          />

          {/* Phase 3: Final Dark Cockpit Cut */}
          <motion.div
            className="absolute inset-0 bg-carbon-950"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1] }}
            transition={{ duration: 1.7, times: [0, 0.7, 1] }}
            onAnimationComplete={onComplete}
          />

          {/* HUD Target Lock Flash Text */}
          <motion.div
            className="relative z-10 font-mono text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 0], scale: [0.9, 1.2, 1.5] }}
            transition={{ duration: 1.4, delay: 0.2 }}
          >
            <div className="text-3xl md:text-5xl font-heading font-black text-white tracking-widest uppercase glow-red-text">
              WARP ACCELERATION // LINKING RADIO
            </div>
            <div className="text-sm font-mono text-racing-cyan tracking-widest mt-2 uppercase">
              ENTERING DRIVER COCKPIT POV
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicTransition;

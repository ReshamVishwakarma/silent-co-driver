import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicTransitionProps {
  isActive: boolean;
  onComplete: () => void;
}

export const CinematicTransition: React.FC<CinematicTransitionProps> = ({ isActive, onComplete }) => {
  const hasCompletedRef = useRef(false);

  const triggerComplete = () => {
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete();
    }
  };

  useEffect(() => {
    if (isActive) {
      hasCompletedRef.current = false;
      // Single guaranteed timer fallback to ensure navigation always fires reliably
      const timer = setTimeout(() => {
        triggerComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* Phase 1: High Velocity Red Blur Layer */}
          <motion.div
            className="absolute inset-0 bg-racing-red"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0.9, 0] }}
            transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
          />

          {/* Phase 2: Warp Tunnel Speed Lines Flash */}
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-racing-red to-carbon-950"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 2.2, 3.5] }}
            transition={{ duration: 1.2, delay: 0.15, ease: 'easeIn' }}
          />

          {/* Phase 3: Dark Cockpit Cut & Navigation Trigger */}
          <motion.div
            className="absolute inset-0 bg-carbon-950"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 1] }}
            transition={{ duration: 1.4, times: [0, 0.5, 1] }}
            onAnimationComplete={triggerComplete}
          />

          {/* HUD Target Lock Flash Text */}
          <motion.div
            className="relative z-10 font-mono text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 0], scale: [0.9, 1.15, 1.4] }}
            transition={{ duration: 1.2, delay: 0.15 }}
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

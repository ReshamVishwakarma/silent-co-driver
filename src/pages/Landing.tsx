import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import RaceBackground from '../components/landing/RaceBackground';
import TopHud from '../components/landing/TopHud';
import HeroCar from '../components/landing/HeroCar';
import StartButton from '../components/landing/StartButton';
import SpeedLines from '../components/landing/SpeedLines';
import TelemetryOverlay from '../components/landing/TelemetryOverlay';
import CinematicTransition from '../components/landing/CinematicTransition';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [isAccelerating, setIsAccelerating] = useState(false);

  const handleStartAnalysis = useCallback(() => {
    if (isAccelerating) return; // Prevent double-clicking during acceleration

    if (prefersReducedMotion) {
      navigate('/radio');
      return;
    }

    setIsAccelerating(true);
  }, [isAccelerating, prefersReducedMotion, navigate]);

  const handleTransitionComplete = useCallback(() => {
    navigate('/radio');
  }, [navigate]);

  // Listen for Enter key press on Landing page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !isAccelerating) {
        handleStartAnalysis();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleStartAnalysis, isAccelerating]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-carbon-950 text-white flex flex-col justify-between select-none">
      {/* 1. Motorsport Ambient Multi-Layer Background */}
      <RaceBackground />

      {/* 2. Top System HUD Navbar */}
      <TopHud />

      {/* 3. Speed Particle & Line Overlay */}
      <SpeedLines isAccelerating={isAccelerating} />

      {/* 4. Telemetry Corner Brackets & Status Nodes */}
      <TelemetryOverlay />

      {/* 5. Main Viewport Hero Centerpiece */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-between px-4 py-2 md:py-4 max-w-7xl mx-auto w-full">
        {/* Subtitle Telemetry Header */}
        <motion.div
          className="flex items-center gap-3 text-xs md:text-sm font-mono tracking-[0.25em] text-telemetry-muted uppercase my-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="w-2 h-2 bg-racing-red inline-block clip-corner-br" />
          <span>DRIVER STATE INTELLIGENCE SYSTEM</span>
          <span className="text-white/20">//</span>
          <span className="text-white font-semibold">AI-POWERED RADIO ANALYSIS</span>
        </motion.div>

        {/* Hero Title Typography Hierarchy */}
        <motion.div
          className="text-center relative z-20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="text-xl md:text-3xl font-mono font-bold tracking-[0.4em] text-telemetry-muted uppercase mb-[-8px] md:mb-[-14px]">
            THE
          </div>
          <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none uppercase text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
            SILENT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-red via-red-500 to-white italic glow-red-text">
              CO-DRIVER
            </span>
          </h1>
        </motion.div>

        {/* Formula 1 Race Car Approach Visual */}
        <HeroCar isAccelerating={isAccelerating} />

        {/* Primary CTA & Interactive Telemetry Footer */}
        <motion.div
          className="flex flex-col items-center gap-3 z-30 mb-2 md:mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <StartButton onClick={handleStartAnalysis} disabled={isAccelerating} />

          <div className="flex items-center gap-4 text-[10px] md:text-xs font-mono text-telemetry-muted tracking-widest uppercase">
            <span>PRESS CTA OR ENTER TO LINK RADIO TELEMETRY</span>
            <span className="text-racing-red font-bold">●</span>
            <span>STANDBY MODE READY</span>
          </div>
        </motion.div>
      </main>

      {/* 6. High-Speed Camera-to-Cockpit Cinematic Transition Overlay */}
      <CinematicTransition
        isActive={isAccelerating}
        onComplete={handleTransitionComplete}
      />
    </div>
  );
};

export default Landing;

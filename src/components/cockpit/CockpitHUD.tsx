import React from 'react';
import { motion } from 'framer-motion';
import CockpitTelemetry from './CockpitTelemetry';
import SignalIndicator from './SignalIndicator';
import RadioConsole from './RadioConsole';
import AudioWaveform from './AudioWaveform';
import TransmissionControls from './TransmissionControls';
import { useRadioContext } from '../../context/RadioContext';

export const CockpitHUD: React.FC = () => {
  const { inputMode, audioMetadata, isAnalyzing } = useRadioContext();

  // Derive radio console status
  const getConsoleStatus = () => {
    if (isAnalyzing) return 'PROCESSING';
    if (audioMetadata) return 'READY';
    return 'IDLE';
  };

  return (
    <div className="relative w-screen min-h-screen bg-carbon-950 text-white flex flex-col justify-between overflow-x-hidden select-none">
      {/* 1. Cockpit POV Vignette & Dashboard Framing */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(11,12,14,0.95)_100%)]" />

      {/* Subtle Carbon Fiber Pattern & Telemetry Grid Background */}
      <div className="absolute inset-0 carbon-grid opacity-25 pointer-events-none z-0" />

      {/* 2. Top Race Telemetry Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        <CockpitTelemetry />
      </motion.div>

      {/* 3. Signal HUD Status Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <SignalIndicator
          radioStatus="ACTIVE"
          audioStatus={audioMetadata ? 'CAPTURED' : 'READY'}
          aiStatus={isAnalyzing ? 'PROCESSING' : 'STANDBY'}
        />
      </motion.div>

      {/* 4. Main Cockpit Center Console Viewport */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-6 max-w-6xl mx-auto w-full">
        {/* Central F1 Radio Communication Console */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <RadioConsole status={getConsoleStatus()} />
        </motion.div>

        {/* Live Audio Telemetry Waveform */}
        <motion.div
          className="w-full max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <AudioWaveform isActive={Boolean(audioMetadata) || isAnalyzing} />
        </motion.div>

        {/* Transmission Controls & Mode Toggle */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <TransmissionControls />
        </motion.div>
      </main>

      {/* 5. Footer HUD Status Bar */}
      <footer className="w-full px-6 py-2 bg-carbon-900/60 border-t border-white/5 font-mono text-[10px] text-telemetry-muted flex items-center justify-between z-30">
        <div>COCKPIT POV // F1 TELEMETRY LINK</div>
        <div className="text-racing-cyan">MODE: {inputMode.toUpperCase()} TRANSMISSION</div>
        <div>LATENCY: 12ms</div>
      </footer>
    </div>
  );
};

export default CockpitHUD;

import React from 'react';
import { motion } from 'framer-motion';

interface AudioWaveformProps {
  isActive: boolean;
  isPlaying?: boolean;
  color?: string;
  barCount?: number;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isActive,
  isPlaying = false,
  barCount = 36,
}) => {
  const isAnimating = isActive || isPlaying;

  return (
    <div className="w-full h-16 md:h-20 flex items-center justify-center gap-1 px-4 my-2 overflow-hidden bg-carbon-950/80 border border-white/10 rounded clip-corner-br relative">
      {/* Background Telemetry Centerline */}
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-racing-red/30 pointer-events-none" />

      {/* Waveform Oscilloscope Bars */}
      {Array.from({ length: barCount }).map((_, i) => {
        // Height variation based on active state
        const minH = isAnimating ? 8 : 4;
        const maxH = isAnimating ? Math.sin(i * 0.4) * 28 + 36 : 8;

        return (
          <motion.div
            key={i}
            className={`w-1 rounded-full transition-colors duration-200 ${
              isAnimating
                ? i % 2 === 0
                  ? 'bg-racing-red shadow-[0_0_8px_rgba(225,6,0,0.6)]'
                  : 'bg-white'
                : 'bg-white/20'
            }`}
            animate={
              isAnimating
                ? {
                    height: [`${minH}px`, `${maxH}px`, `${minH}px`],
                  }
                : {
                    height: ['4px', '8px', '4px'],
                  }
            }
            transition={{
              duration: isAnimating ? 0.4 + (i % 5) * 0.1 : 2,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
              delay: (i % 6) * 0.08,
            }}
          />
        );
      })}

      {/* Dynamic Telemetry Oscilloscope Grid Labels */}
      <div className="absolute top-1 left-2 font-mono text-[9px] text-white/30">
        48.0 kHz // PCM
      </div>
      <div className="absolute bottom-1 right-2 font-mono text-[9px] text-racing-cyan">
        {isAnimating ? 'SIGNAL CAPTURED [0dB]' : 'STANDBY [-60dB]'}
      </div>
    </div>
  );
};

export default AudioWaveform;

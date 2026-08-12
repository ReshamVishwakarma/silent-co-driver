import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RaceTrackLoaderProps {
  progressPercentage: number;
}

export const RaceTrackLoader: React.FC<RaceTrackLoaderProps> = ({ progressPercentage }) => {
  const prefersReducedMotion = useReducedMotion();

  // SVG Track path definition (stylized F1 circuit layout)
  const trackPath =
    'M 100 80 L 300 80 C 350 80, 380 120, 360 170 L 320 230 C 300 260, 260 270, 200 270 L 100 270 C 50 270, 30 220, 50 170 C 70 120, 50 80, 100 80 Z';

  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center pointer-events-none z-10">
      <svg
        viewBox="0 0 400 340"
        className="w-full h-full drop-shadow-[0_0_20px_rgba(225,6,0,0.2)] overflow-visible"
      >
        {/* 1. Track Base Glow Surface */}
        <path
          d={trackPath}
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 2. Dark Track Asphalt Surface */}
        <path
          d={trackPath}
          fill="none"
          stroke="#121418"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 3. Outer & Inner Technical Telemetry Outlines */}
        <path
          d={trackPath}
          fill="none"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* 4. Active Progress Arc Overlay */}
        <motion.path
          d={trackPath}
          fill="none"
          stroke="#e10600"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: progressPercentage / 100 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />

        {/* 5. Traveling Beacon Car Particle */}
        {!prefersReducedMotion && (
          <motion.circle
            r="7"
            fill="#e10600"
            className="shadow-[0_0_15px_#e10600]"
            animate={{
              offsetDistance: ['0%', '100%'],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              offsetPath: `path("${trackPath}")`,
            }}
          />
        )}

        {/* Apex Sector Ticks */}
        <circle cx="100" cy="80" r="3" fill="#06b6d4" />
        <circle cx="360" cy="170" r="3" fill="#ffb703" />
        <circle cx="100" cy="270" r="3" fill="#10b981" />
      </svg>

      {/* Center Track Data Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center font-mono z-20">
        <div className="text-[10px] text-telemetry-muted tracking-widest uppercase">
          AI ENGINE
        </div>
        <div className="text-3xl md:text-4xl font-heading font-black text-white my-0.5">
          {progressPercentage}%
        </div>
        <div className="text-[10px] text-racing-cyan font-bold tracking-widest uppercase">
          {progressPercentage === 100 ? 'COMPLETE' : 'PROCESSING'}
        </div>
      </div>
    </div>
  );
};

export default RaceTrackLoader;

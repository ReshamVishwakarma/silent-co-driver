import React from 'react';

export const RaceBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* 1. Base Carbon Background */}
      <div className="absolute inset-0 bg-[#0b0c0e]" />

      {/* 2. Carbon Grid Texture */}
      <div className="absolute inset-0 carbon-grid opacity-30" />

      {/* 3. Subtle Technical Diagonal Telemetry Lines */}
      <div className="absolute inset-0 diagonal-telemetry-lines opacity-20" />

      {/* 4. Faint Red Motorsport Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-racing-red/15 via-racing-red/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* 5. Subtle Bottom Track Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-carbon-900/80 to-transparent" />
    </div>
  );
};

export default RaceBackground;

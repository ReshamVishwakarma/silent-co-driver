import React from 'react';

export const CockpitTelemetry: React.FC = () => {
  return (
    <div className="w-full px-4 py-2.5 bg-carbon-900/80 border-b border-white/10 font-mono text-[11px] flex items-center justify-between text-telemetry-muted backdrop-blur-md z-30">
      {/* Left: Lap & Position */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">LAP</span>
          <span className="font-bold text-white text-xs">27 / 58</span>
        </div>
        <span className="text-white/10">|</span>
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">POS</span>
          <span className="font-heading font-black text-racing-red text-sm">P1</span>
        </div>
        <span className="text-white/10 hidden md:inline">|</span>
        <div className="hidden md:flex items-center gap-2">
          <span className="text-white/40 uppercase">SESSION</span>
          <span className="font-semibold text-white">GRAND PRIX</span>
        </div>
      </div>

      {/* Center: Live Lap Time & Sector */}
      <div className="hidden lg:flex items-center gap-6 border-x border-white/10 px-6">
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">LAST LAP</span>
          <span className="font-mono font-bold text-racing-cyan text-xs">01:24.381</span>
        </div>
        <span className="text-white/10">|</span>
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">SECTOR</span>
          <span className="font-mono font-bold text-racing-amber text-xs">S2 ACTIVE</span>
        </div>
      </div>

      {/* Right: Radio Link & Signal Strength */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">RADIO</span>
          <span className="text-white font-bold">CH 01</span>
        </div>
        <span className="text-white/10">|</span>
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase">SIGNAL</span>
          <span className="text-racing-green font-mono font-bold">98%</span>
        </div>
      </div>
    </div>
  );
};

export default CockpitTelemetry;

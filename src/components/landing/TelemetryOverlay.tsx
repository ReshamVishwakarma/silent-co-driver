import React from 'react';

export const TelemetryOverlay: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden font-mono text-[10px] text-telemetry-muted">
      {/* Top Left Bracket & HUD Node */}
      <div className="absolute top-20 left-6 md:left-12 flex flex-col gap-1 border-l-2 border-t-2 border-white/20 pl-3 pt-2">
        <span className="text-racing-red font-bold tracking-widest uppercase">SYSTEM</span>
        <span className="text-white font-bold">READY // OPTIMAL</span>
        <span className="text-telemetry-muted">LATENCY: 0.04ms</span>
      </div>

      {/* Top Right Bracket & Channel */}
      <div className="absolute top-20 right-6 md:right-12 flex flex-col items-end gap-1 border-r-2 border-t-2 border-white/20 pr-3 pt-2 text-right">
        <span className="text-racing-cyan font-bold tracking-widest uppercase">RADIO</span>
        <span className="text-white font-bold">CHANNEL 01 // PIT-TO-CAR</span>
        <span className="text-telemetry-muted">ENCRYPTION: AES-256</span>
      </div>

      {/* Bottom Left Telemetry Standby Node */}
      <div className="absolute bottom-24 left-6 md:left-12 hidden md:flex flex-col gap-1 border-l-2 border-b-2 border-white/20 pl-3 pb-2">
        <span className="text-racing-amber font-bold tracking-widest uppercase">AI ENGINE</span>
        <span className="text-white font-bold">STANDBY // NEURAL MATRIX</span>
        <div className="flex gap-1.5 mt-1">
          <span className="w-1.5 h-3 bg-racing-green" />
          <span className="w-1.5 h-3 bg-racing-green" />
          <span className="w-1.5 h-3 bg-racing-green" />
          <span className="w-1.5 h-3 bg-racing-amber" />
          <span className="w-1.5 h-3 bg-white/20" />
        </div>
      </div>

      {/* Bottom Right Session Telemetry Node */}
      <div className="absolute bottom-24 right-6 md:right-12 hidden md:flex flex-col items-end gap-1 border-r-2 border-b-2 border-white/20 pr-3 pb-2 text-right">
        <span className="text-racing-red font-bold tracking-widest uppercase">SESSION</span>
        <span className="text-white font-bold">GRAND PRIX // RACE DAY</span>
        <span className="text-telemetry-muted">TRACK TEMP: 42.8°C</span>
      </div>

      {/* Telemetry Ruler Ticks on Left Side */}
      <div className="absolute left-2 top-1/3 bottom-1/3 hidden lg:flex flex-col justify-between items-center text-[9px] text-white/30">
        <span>100</span>
        <span>075</span>
        <span>050</span>
        <span>025</span>
        <span>000</span>
      </div>

      {/* Scanline Effect Overlay */}
      <div className="absolute inset-0 scanline-overlay opacity-15 pointer-events-none" />
    </div>
  );
};

export default TelemetryOverlay;

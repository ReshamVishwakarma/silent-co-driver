import React from 'react';

export const AnalysisTelemetry: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden font-mono text-[10px] text-telemetry-muted">
      {/* Top Left Bracket */}
      <div className="absolute top-20 left-6 md:left-12 flex flex-col gap-1 border-l-2 border-t-2 border-white/20 pl-3 pt-2">
        <span className="text-racing-red font-bold uppercase tracking-widest">ENGINE MATRIX</span>
        <span className="text-white font-bold">48.0 kHz // PCM 16-BIT</span>
        <span className="text-telemetry-muted">LATENCY: 42ms</span>
      </div>

      {/* Top Right Bracket */}
      <div className="absolute top-20 right-6 md:right-12 flex flex-col items-end gap-1 border-r-2 border-t-2 border-white/20 pr-3 pt-2 text-right">
        <span className="text-racing-cyan font-bold uppercase tracking-widest">MODEL LINK</span>
        <span className="text-white font-bold font-mono">ASR + TONE MATRIX</span>
        <span className="text-racing-green font-bold">SIGNAL: 98%</span>
      </div>

      {/* Bottom Left Bracket */}
      <div className="absolute bottom-16 left-6 md:left-12 hidden md:flex flex-col gap-1 border-l-2 border-b-2 border-white/20 pl-3 pb-2">
        <span className="text-racing-amber font-bold uppercase tracking-widest">CORRELATION</span>
        <span className="text-white font-bold">LAP DELTA // SECTOR 2</span>
        <span className="text-telemetry-muted">SIMULATION ACTIVE</span>
      </div>

      {/* Bottom Right Bracket */}
      <div className="absolute bottom-16 right-6 md:right-12 hidden md:flex flex-col items-end gap-1 border-r-2 border-b-2 border-white/20 pr-3 pb-2 text-right">
        <span className="text-racing-red font-bold uppercase tracking-widest">PIPELINE</span>
        <span className="text-white font-bold">AI RACE ENGINEERING</span>
        <span className="text-racing-green font-bold">STATUS: RUNNING</span>
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 scanline-overlay opacity-15 pointer-events-none" />
    </div>
  );
};

export default AnalysisTelemetry;

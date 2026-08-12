import React from 'react';

export const TopHud: React.FC = () => {
  return (
    <header className="relative z-30 w-full px-6 py-5 flex items-center justify-between font-mono border-b border-white/5 bg-carbon-950/60 backdrop-blur-md">
      {/* Left: Brand & Engineering Sublabel */}
      <div className="flex items-center gap-4">
        <div className="w-2 h-7 bg-racing-red clip-corner-br" />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-xl tracking-wider text-white">
              SILENT CO-DRIVER
            </span>
            <span className="text-[10px] px-1.5 py-0.5 bg-racing-red/20 text-racing-red border border-racing-red/40 font-bold uppercase tracking-widest clip-hud-badge">
              v1.0-GP
            </span>
          </div>
          <p className="text-[10px] text-telemetry-muted tracking-widest uppercase">
            RACE ENGINEERING INTELLIGENCE
          </p>
        </div>
      </div>

      {/* Center: System Telemetry Breadcrumb (Hidden on small screens) */}
      <div className="hidden md:flex items-center gap-6 text-[11px] text-telemetry-muted tracking-widest uppercase border-x border-white/10 px-6 py-1">
        <div className="flex items-center gap-2">
          <span className="text-white font-bold">LATENCY</span>
          <span className="text-racing-green font-mono">12ms</span>
        </div>
        <span className="text-white/20">|</span>
        <div className="flex items-center gap-2">
          <span className="text-white font-bold">FREQ</span>
          <span className="text-racing-cyan font-mono">48.0 kHz</span>
        </div>
      </div>

      {/* Right: System Status Indicator */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 bg-carbon-900 border border-white/10 clip-hud-badge text-[11px] font-bold tracking-widest">
          <span className="text-telemetry-muted uppercase">SYSTEM STATUS</span>
          <span className="flex items-center gap-1.5 text-racing-green">
            <span className="w-2 h-2 rounded-full bg-racing-green animate-pulse" />
            ONLINE
          </span>
        </div>
      </div>
    </header>
  );
};

export default TopHud;

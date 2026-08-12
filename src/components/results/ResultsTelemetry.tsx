import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ResultsTelemetryProps {
  currentLap?: number;
}

export const ResultsTelemetry: React.FC<ResultsTelemetryProps> = ({ currentLap = 42 }) => {
  const navigate = useNavigate();

  return (
    <header className="relative z-30 w-full px-6 py-4 flex items-center justify-between font-mono border-b border-white/10 bg-carbon-950/80 backdrop-blur-md">
      {/* Left: Brand & Engineering Title */}
      <div className="flex items-center gap-3">
        <div className="w-2 h-7 bg-racing-red clip-corner-br" />
        <div>
          <span className="font-heading font-black text-lg text-white tracking-wider uppercase">
            SILENT CO-DRIVER
          </span>
          <span className="text-[10px] text-telemetry-muted tracking-widest uppercase block">
            RACE ENGINEERING INTELLIGENCE CONSOLE
          </span>
        </div>
      </div>

      {/* Center: Title Breadcrumb */}
      <div className="hidden lg:flex items-center gap-3 text-xs tracking-widest uppercase border-x border-white/10 px-6 py-1">
        <span className="text-racing-cyan font-bold">POST-RACE TELEMETRY</span>
        <span className="text-white/20">//</span>
        <span className="text-white font-semibold">DRIVER STATE INSIGHT</span>
      </div>

      {/* Right: Session Info & Return Button */}
      <div className="flex items-center gap-4 text-[11px]">
        <div className="hidden sm:flex items-center gap-4 text-telemetry-muted">
          <span>
            LAP <strong className="text-white font-mono">{currentLap} / 58</strong>
          </span>
          <span className="text-white/20">|</span>
          <span>
            POS <strong className="text-racing-red font-heading">P1</strong>
          </span>
        </div>

        <button
          onClick={() => navigate('/radio')}
          className="px-3.5 py-1.5 bg-carbon-900 border border-white/20 hover:border-racing-red text-white hover:text-racing-red text-[10px] font-bold tracking-widest uppercase clip-hud-badge transition-colors cursor-pointer"
        >
          ← COCKPIT RADIO
        </button>
      </div>
    </header>
  );
};

export default ResultsTelemetry;

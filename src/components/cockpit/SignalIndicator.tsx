import React from 'react';

export interface SignalIndicatorProps {
  radioStatus: 'ACTIVE' | 'STANDBY' | 'ERROR';
  audioStatus: 'STANDBY' | 'RECEIVING' | 'CAPTURED' | 'READY';
  aiStatus: 'STANDBY' | 'PROCESSING' | 'READY';
}

export const SignalIndicator: React.FC<SignalIndicatorProps> = ({
  radioStatus,
  audioStatus,
  aiStatus,
}) => {
  return (
    <div className="w-full flex items-center justify-between px-6 py-2 bg-carbon-950/70 border-y border-white/5 font-mono text-[10px] text-telemetry-muted">
      {/* Radio Link Indicator */}
      <div className="flex items-center gap-2">
        <span className="text-white/40 uppercase">RADIO LINK</span>
        <span className="flex items-center gap-1.5 font-bold text-white">
          <span
            className={`w-2 h-2 rounded-full ${
              radioStatus === 'ACTIVE'
                ? 'bg-racing-green animate-pulse'
                : radioStatus === 'ERROR'
                ? 'bg-racing-red animate-ping'
                : 'bg-white/40'
            }`}
          />
          {radioStatus}
        </span>
      </div>

      {/* Audio Signal Status */}
      <div className="flex items-center gap-2">
        <span className="text-white/40 uppercase">AUDIO SIGNAL</span>
        <span className="flex items-center gap-1.5 font-bold text-racing-cyan">
          <span
            className={`w-2 h-2 rounded-full ${
              audioStatus === 'RECEIVING'
                ? 'bg-racing-red animate-ping'
                : audioStatus === 'CAPTURED' || audioStatus === 'READY'
                ? 'bg-racing-green'
                : 'bg-white/40'
            }`}
          />
          {audioStatus}
        </span>
      </div>

      {/* AI Engine Status */}
      <div className="flex items-center gap-2">
        <span className="text-white/40 uppercase">AI SYSTEM</span>
        <span className="flex items-center gap-1.5 font-bold text-racing-amber">
          <span
            className={`w-2 h-2 rounded-full ${
              aiStatus === 'PROCESSING'
                ? 'bg-racing-amber animate-pulse'
                : aiStatus === 'READY'
                ? 'bg-racing-green'
                : 'bg-white/40'
            }`}
          />
          {aiStatus}
        </span>
      </div>
    </div>
  );
};

export default SignalIndicator;

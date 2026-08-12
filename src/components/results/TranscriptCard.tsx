import React from 'react';

interface TranscriptCardProps {
  transcript: string;
  timestamp?: string;
  currentLap?: number;
}

export const TranscriptCard: React.FC<TranscriptCardProps> = ({
  transcript,
  timestamp = '12:44:02 UTC',
  currentLap = 42,
}) => {
  return (
    <div className="w-full p-6 bg-carbon-900/90 border border-white/10 clip-corner-br shadow-2xl flex flex-col justify-between font-mono relative">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-racing-green clip-corner-br" />
          <span className="font-heading font-bold text-xs text-telemetry-muted tracking-widest uppercase">
            RACE RADIO TRANSCRIPT
          </span>
        </div>
        <div className="text-[10px] text-telemetry-muted flex items-center gap-2">
          <span>LAP {currentLap}</span>
          <span className="text-white/20">|</span>
          <span className="text-racing-cyan">CH 01</span>
        </div>
      </div>

      {/* Main Quote Block */}
      <div className="my-2 p-4 bg-carbon-950 border-l-4 border-racing-red clip-corner-br">
        <div className="text-[10px] text-telemetry-muted font-mono mb-2 flex items-center gap-2">
          <span>[{timestamp}]</span>
          <span className="text-racing-red font-bold">DRIVER → PIT</span>
        </div>
        <p className="text-base md:text-lg font-heading font-bold text-white leading-relaxed italic">
          "{transcript}"
        </p>
      </div>

      {/* Audio Waveform Snippet */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-2 text-[10px] text-telemetry-muted">
        <span>AUDIO STREAM: 48.0 KHZ</span>
        <span className="text-racing-green">ASR ACCURACY: 98.6%</span>
      </div>
    </div>
  );
};

export default TranscriptCard;

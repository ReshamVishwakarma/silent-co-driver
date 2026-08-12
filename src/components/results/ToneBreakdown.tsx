import React from 'react';
import { ToneScore } from '../../types/analysis';

interface ToneBreakdownProps {
  toneScores: ToneScore[];
}

export const ToneBreakdown: React.FC<ToneBreakdownProps> = ({ toneScores }) => {
  // Sort descending by score
  const sortedScores = [...toneScores].sort((a, b) => b.score - a.score);

  return (
    <div className="w-full p-6 bg-carbon-900/90 border border-white/10 clip-corner-br shadow-2xl flex flex-col justify-between font-mono">
      {/* HUD Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-racing-cyan clip-corner-br" />
          <span className="font-heading font-bold text-xs text-telemetry-muted tracking-widest uppercase">
            TONE DISTRIBUTION MATRIX
          </span>
        </div>
        <span className="text-[10px] text-telemetry-muted">ACOU-PITCH VARIANCE</span>
      </div>

      {/* Horizontal Bar Items */}
      <div className="flex flex-col gap-3 my-1">
        {sortedScores.map((item, index) => {
          const percentage = Math.round(item.score * 100);
          const isHighest = index === 0;

          return (
            <div key={item.tone} className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-xs">
                <span
                  className={`font-bold ${
                    isHighest ? 'text-white font-heading text-sm' : 'text-telemetry-muted'
                  }`}
                >
                  {item.tone}
                </span>
                <span
                  className={`font-bold ${
                    isHighest ? 'text-racing-red font-mono' : 'text-telemetry-muted'
                  }`}
                >
                  {percentage}%
                </span>
              </div>

              {/* Telemetry Horizontal Bar */}
              <div className="w-full bg-carbon-950 h-2.5 rounded overflow-hidden border border-white/10">
                <div
                  className={`h-full transition-all duration-1000 ${
                    isHighest
                      ? 'bg-racing-red shadow-[0_0_10px_rgba(225,6,0,0.8)]'
                      : 'bg-white/20'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ToneBreakdown;

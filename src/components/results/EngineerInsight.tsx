import React from 'react';

interface EngineerInsightProps {
  insight: string;
  recommendedAction: string;
  engineerVoiceSummary?: string;
  driverTone: string;
}

export const EngineerInsight: React.FC<EngineerInsightProps> = ({
  insight,
  recommendedAction,
  engineerVoiceSummary,
  driverTone,
}) => {
  return (
    <div className="w-full p-6 bg-carbon-900/90 border border-racing-red/60 clip-corner-br shadow-2xl font-mono flex flex-col justify-between relative">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-racing-red clip-corner-br animate-pulse" />
          <span className="font-heading font-black text-sm text-white tracking-widest uppercase">
            RACE ENGINEER INSIGHT
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 bg-racing-red/20 text-racing-red font-bold uppercase clip-hud-badge">
          TACTICAL DECISION
        </span>
      </div>

      {/* Observation & Performance Section */}
      <div className="space-y-4 my-1">
        <div>
          <div className="text-[10px] text-racing-cyan font-bold tracking-widest uppercase mb-1">
            OBSERVATION & PERFORMANCE CORRELATION
          </div>
          <p className="text-xs md:text-sm text-white leading-relaxed bg-carbon-950 p-3 border border-white/10 clip-corner-br">
            {insight}
          </p>
        </div>

        {/* Actionable Strategy Recommendation */}
        <div>
          <div className="text-[10px] text-racing-red font-bold tracking-widest uppercase mb-1">
            RECOMMENDED PIT & STRATEGY ACTION
          </div>
          <div className="p-3.5 bg-racing-red/10 border-l-4 border-racing-red text-white text-xs md:text-sm font-bold leading-relaxed clip-corner-br">
            {recommendedAction}
          </div>
        </div>

        {/* Engineer Radio Voice Note */}
        {engineerVoiceSummary && (
          <div className="text-[11px] text-telemetry-muted font-mono pt-1">
            ENGINEER SUMMARY: <span className="text-white italic">"{engineerVoiceSummary}"</span>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-4 text-[10px] text-telemetry-muted">
        <span>STRATEGY MATRIX v4.2</span>
        <span className="text-racing-green font-bold">STATUS: READY FOR PIT-TO-CAR RADIO</span>
      </div>

      {/* Red Corner Accent */}
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-racing-red" />
    </div>
  );
};

export default EngineerInsight;

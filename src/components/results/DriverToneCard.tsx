import React from 'react';

interface DriverToneCardProps {
  tone: string;
  confidence: number;
  category: string;
  urgency: string;
}

export const DriverToneCard: React.FC<DriverToneCardProps> = ({
  tone,
  confidence,
  category,
  urgency,
}) => {
  const confidencePercent = Math.round(confidence * 100);

  const getUrgencyColor = (urg: string) => {
    switch (urg) {
      case 'CRITICAL':
        return 'bg-racing-red text-white border-racing-red';
      case 'HIGH':
        return 'bg-racing-red/20 text-racing-red border-racing-red/60';
      case 'MEDIUM':
        return 'bg-racing-amber/20 text-racing-amber border-racing-amber/60';
      default:
        return 'bg-racing-green/20 text-racing-green border-racing-green/60';
    }
  };

  return (
    <div className="w-full p-6 bg-carbon-900/90 border border-white/10 clip-corner-br shadow-2xl flex flex-col justify-between relative overflow-hidden">
      {/* HUD Header Label */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-racing-red clip-corner-br" />
          <span className="font-heading font-bold text-xs text-telemetry-muted tracking-widest uppercase">
            PRIMARY DRIVER TONE
          </span>
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 border font-bold uppercase tracking-widest clip-hud-badge ${getUrgencyColor(
            urgency
          )}`}
        >
          {urgency} URGENCY
        </span>
      </div>

      {/* Main Tone Display */}
      <div className="my-2">
        <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white uppercase glow-red-text mb-2">
          {tone}
        </div>
        <div className="text-xs font-mono text-telemetry-muted tracking-wider">
          CATEGORY: <strong className="text-racing-cyan uppercase">{category.replace('_', ' ')}</strong>
        </div>
      </div>

      {/* Confidence Percentage Bar */}
      <div className="border-t border-white/10 pt-4 mt-2 font-mono">
        <div className="flex justify-between items-center text-xs mb-1.5">
          <span className="text-telemetry-muted">MODEL CONFIDENCE</span>
          <span className="text-racing-green font-bold text-sm">{confidencePercent}%</span>
        </div>
        <div className="w-full bg-carbon-950 h-2 rounded overflow-hidden border border-white/10">
          <div
            className="bg-racing-green h-full transition-all duration-1000"
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Corner Brackets */}
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-racing-red/60" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-racing-red/60" />
    </div>
  );
};

export default DriverToneCard;

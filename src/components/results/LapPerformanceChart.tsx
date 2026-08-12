import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { LapTime } from '../../types/analysis';

interface LapPerformanceChartProps {
  lapTimes: LapTime[];
  currentLap: number;
  driverTone: string;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data: LapTime = payload[0].payload;
    return (
      <div className="bg-carbon-950 border border-racing-red p-3 font-mono text-xs clip-corner-br shadow-2xl">
        <div className="text-racing-red font-bold uppercase mb-1">
          LAP {data.lap} TELEMETRY
        </div>
        <div className="text-white font-bold">
          TIME: <span className="text-racing-cyan">{data.formattedTime}</span>
        </div>
        <div className="text-telemetry-muted">
          DELTA: <span className={data.deltaSeconds > 0 ? 'text-racing-red' : 'text-racing-green'}>
            {data.deltaSeconds > 0 ? `+${data.deltaSeconds}s` : `${data.deltaSeconds}s`}
          </span>
        </div>
        <div className="text-telemetry-muted mt-1">
          STRESS INDEX: <span className="text-racing-amber font-bold">{data.driverStressScore}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export const LapPerformanceChart: React.FC<LapPerformanceChartProps> = ({
  lapTimes,
  currentLap,
  driverTone,
}) => {
  return (
    <div className="w-full p-6 bg-carbon-900/90 border border-white/10 clip-corner-br shadow-2xl font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-3 mb-4 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-racing-red clip-corner-br" />
            <span className="font-heading font-bold text-sm text-white tracking-widest uppercase">
              LAP PERFORMANCE vs DRIVER STRESS
            </span>
          </div>
          <p className="text-[10px] text-telemetry-muted mt-0.5">
            CORRELATION OBSERVED BETWEEN RADIO STRESS SPIKE & LAP TIME DEGRADATION
          </p>
        </div>

        {/* Current Lap Callout Badge */}
        <div className="px-3 py-1 bg-racing-red/20 border border-racing-red text-racing-red text-[11px] font-bold uppercase clip-hud-badge">
          ANALYZED: LAP {currentLap} ({driverTone})
        </div>
      </div>

      {/* Recharts Telemetry Line Chart Container */}
      <div className="w-full h-64 md:h-72 my-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lapTimes} margin={{ top: 15, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="lap"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(val) => `LAP ${val}`}
            />
            <YAxis
              stroke="#64748b"
              domain={['auto', 'auto']}
              tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(val) => `${val}s`}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Vertical Marker Line for Current Analyzed Lap */}
            <ReferenceLine
              x={currentLap}
              stroke="#e10600"
              strokeWidth={2}
              strokeDasharray="4 4"
              label={{
                value: `RADIO TRANSMISSION (LAP ${currentLap})`,
                fill: '#e10600',
                fontSize: 10,
                position: 'top',
                fontFamily: 'JetBrains Mono',
              }}
            />

            <Line
              type="monotone"
              dataKey="timeSeconds"
              stroke="#06b6d4"
              strokeWidth={3}
              dot={{ r: 5, fill: '#06b6d4', strokeWidth: 2, stroke: '#0b0c0e' }}
              activeDot={{ r: 8, fill: '#e10600', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Footer Legend */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-2 text-[10px] text-telemetry-muted">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-racing-cyan inline-block" /> LAP TIME (SEC)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-racing-red inline-block" /> RADIO SPIKE
          </span>
        </div>
        <div>SOURCE: ECU TELEMETRY LINK</div>
      </div>
    </div>
  );
};

export default LapPerformanceChart;

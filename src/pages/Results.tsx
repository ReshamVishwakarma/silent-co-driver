import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRadioContext } from '../context/RadioContext';
import { MOCK_ANALYSIS_RESULT } from '../services/analysisService';
import ResultsTelemetry from '../components/results/ResultsTelemetry';
import DriverToneCard from '../components/results/DriverToneCard';
import ToneBreakdown from '../components/results/ToneBreakdown';
import TranscriptCard from '../components/results/TranscriptCard';
import LapPerformanceChart from '../components/results/LapPerformanceChart';
import EngineerInsight from '../components/results/EngineerInsight';

export const Results: React.FC = () => {
  const navigate = useNavigate();
  const { analysisResult } = useRadioContext();

  // Fallback to mock result if user opens /results directly
  const data = analysisResult || MOCK_ANALYSIS_RESULT;

  if (!data) {
    return (
      <div className="min-h-screen bg-carbon-950 text-white p-8 flex flex-col items-center justify-center font-mono">
        <div className="border border-racing-red p-8 bg-carbon-900 clip-corner-br max-w-md w-full text-center">
          <div className="text-racing-red font-heading font-black text-xl mb-2">
            NO ANALYSIS AVAILABLE
          </div>
          <p className="text-telemetry-muted text-xs mb-6">
            Transmission telemetry data not found. Please record or select an audio file first.
          </p>
          <button
            onClick={() => navigate('/radio')}
            className="px-6 py-3 bg-racing-red text-white text-xs font-bold uppercase clip-corner-br hover:bg-red-600 cursor-pointer"
          >
            RETURN TO RADIO
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen min-h-screen bg-carbon-950 text-white flex flex-col justify-between overflow-x-hidden select-none">
      {/* Carbon Grid & Motorsport Background */}
      <div className="absolute inset-0 carbon-grid opacity-25 pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-racing-red/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Telemetry Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <ResultsTelemetry currentLap={data.currentLap} />
      </motion.div>

      {/* Main Dashboard Layout Container */}
      <main className="relative z-20 flex-1 max-w-7xl mx-auto w-full px-4 py-6 flex flex-col gap-6">
        {/* Top Section: Driver Tone Card & Radio Transcript */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            className="lg:col-span-5 flex"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <DriverToneCard
              tone={data.tone}
              confidence={data.toneConfidence}
              category={data.category}
              urgency={data.urgency}
            />
          </motion.div>

          <motion.div
            className="lg:col-span-7 flex"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <TranscriptCard
              transcript={data.transcript}
              timestamp={data.telemetry[0]?.timestamp || '12:44:02 UTC'}
              currentLap={data.currentLap}
            />
          </motion.div>
        </div>

        {/* Middle Section: Lap Performance Recharts Telemetry Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <LapPerformanceChart
            lapTimes={data.lapTimes}
            currentLap={data.currentLap}
            driverTone={data.tone}
          />
        </motion.div>

        {/* Bottom Section: Tone Breakdown Matrix & Race Engineer Insight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            className="lg:col-span-5 flex"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <ToneBreakdown toneScores={data.toneScores} />
          </motion.div>

          <motion.div
            className="lg:col-span-7 flex"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <EngineerInsight
              insight={data.insight}
              recommendedAction={data.recommendedAction}
              engineerVoiceSummary={data.engineerVoiceSummary}
              driverTone={data.tone}
            />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-2 bg-carbon-900/60 border-t border-white/5 font-mono text-[10px] text-telemetry-muted flex items-center justify-between z-30">
        <div>POST-RACE ENGINEERING INTELLIGENCE</div>
        <div className="text-racing-green">STATUS: DECISION SUPPORT READY</div>
        <div>SESSION COMPLETED</div>
      </footer>
    </div>
  );
};

export default Results;

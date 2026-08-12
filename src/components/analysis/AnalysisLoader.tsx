import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import RaceTrackLoader from './RaceTrackLoader';
import ProcessingSteps, { StepItem } from './ProcessingSteps';
import AnalysisTelemetry from './AnalysisTelemetry';
import AudioWaveform from '../cockpit/AudioWaveform';
import { useRadioContext } from '../../context/RadioContext';

const INITIAL_STEPS: StepItem[] = [
  { id: 'audio', label: 'AUDIO SIGNAL', description: 'Decoding 48.0 kHz PCM stream & audio levels', state: 'WAITING' },
  { id: 'speech', label: 'SPEECH EXTRACTION', description: 'Whisper ASR Speech-to-Text transcription', state: 'WAITING' },
  { id: 'text', label: 'TEXT ANALYSIS', description: 'Classifying driver intent, category & urgency', state: 'WAITING' },
  { id: 'tone', label: 'TONE ANALYSIS', description: 'Acoustic pitch variance & driver stress matrix', state: 'WAITING' },
  { id: 'lap', label: 'LAP CORRELATION', description: 'Correlating stress spikes with lap time delta', state: 'WAITING' },
];

export const AnalysisLoader: React.FC = () => {
  const navigate = useNavigate();
  const { analysisResult, executeAnalysis } = useRadioContext();

  const [steps, setSteps] = useState<StepItem[]>(INITIAL_STEPS);
  const [progressPercentage, setProgressPercentage] = useState<number>(0);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    const runPipeline = async () => {
      try {
        setHasError(false);

        // Ensure analysis result is executing or available in context
        const analysisPromise = analysisResult
          ? Promise.resolve(analysisResult)
          : executeAnalysis();

        // 1. Stage 1: Audio Signal (0 -> 20%)
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 0 ? { ...s, state: 'PROCESSING' } : s))
        );
        setProgressPercentage(12);

        await new Promise((r) => setTimeout(r, 800));
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 0 ? { ...s, state: 'COMPLETE' } : s))
        );
        setProgressPercentage(25);

        // 2. Stage 2: Speech Extraction (25 -> 45%)
        setSteps((prev) =>
          prev.map((s, i) => (i === 1 ? { ...s, state: 'PROCESSING' } : s))
        );
        await new Promise((r) => setTimeout(r, 800));
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 1 ? { ...s, state: 'COMPLETE' } : s))
        );
        setProgressPercentage(50);

        // 3. Stage 3: Text Analysis (50 -> 70%)
        setSteps((prev) =>
          prev.map((s, i) => (i === 2 ? { ...s, state: 'PROCESSING' } : s))
        );
        await new Promise((r) => setTimeout(r, 800));
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 2 ? { ...s, state: 'COMPLETE' } : s))
        );
        setProgressPercentage(72);

        // 4. Stage 4: Tone Analysis (72 -> 88%)
        setSteps((prev) =>
          prev.map((s, i) => (i === 3 ? { ...s, state: 'PROCESSING' } : s))
        );
        await new Promise((r) => setTimeout(r, 900));
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 3 ? { ...s, state: 'COMPLETE' } : s))
        );
        setProgressPercentage(88);

        // Wait for actual promise resolution if backend is still processing
        await analysisPromise;

        // 5. Stage 5: Lap Correlation (88 -> 100%)
        setSteps((prev) =>
          prev.map((s, i) => (i === 4 ? { ...s, state: 'PROCESSING' } : s))
        );
        await new Promise((r) => setTimeout(r, 900));
        if (!isMounted) return;
        setSteps((prev) =>
          prev.map((s, i) => (i === 4 ? { ...s, state: 'COMPLETE' } : s))
        );
        setProgressPercentage(100);
        setIsComplete(true);

        // Pause briefly to show completion before smooth navigation to /results
        await new Promise((r) => setTimeout(r, 1200));
        if (!isMounted) return;
        navigate('/results');
      } catch (err) {
        if (isMounted) {
          console.error('[Analysis Page] Pipeline processing error', err);
          setHasError(true);
        }
      }
    };

    runPipeline();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative w-screen min-h-screen bg-carbon-950 text-white flex flex-col justify-between overflow-x-hidden select-none">
      {/* Background Motorsport Texture & Telemetry Grid */}
      <div className="absolute inset-0 carbon-grid opacity-25 pointer-events-none z-0" />

      {/* Top Header Bar */}
      <header className="relative z-30 w-full px-6 py-4 flex items-center justify-between font-mono border-b border-white/10 bg-carbon-950/70 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-2 h-6 bg-racing-red clip-corner-br" />
          <div>
            <span className="font-heading font-black text-lg text-white tracking-wider uppercase">
              SILENT CO-DRIVER
            </span>
            <span className="text-[10px] text-telemetry-muted tracking-widest uppercase block">
              DRIVER STATE INTELLIGENCE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 bg-carbon-900 border border-white/10 clip-hud-badge text-[11px] font-bold">
          <span className="text-telemetry-muted uppercase">AI ENGINE</span>
          <span className="flex items-center gap-1.5 text-racing-green">
            <span className="w-2 h-2 rounded-full bg-racing-green animate-pulse" />
            ACTIVE
          </span>
        </div>
      </header>

      {/* Telemetry Corner HUD Elements */}
      <AnalysisTelemetry />

      {/* Main Analysis Processing Viewport */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-between px-4 py-4 max-w-5xl mx-auto w-full">
        {/* Title Header */}
        <div className="text-center font-mono my-2">
          <div className="text-xs md:text-sm font-bold text-racing-cyan tracking-[0.3em] uppercase mb-1">
            PROCESSING RACE RADIO TRANSMISSION
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-black tracking-tight text-white uppercase">
            ANALYZING{' '}
            <span className="text-racing-red glow-red-text">DRIVER STATE</span>
          </h1>
          <div className="text-xs text-telemetry-muted tracking-widest uppercase mt-2">
            TRANSMISSION RECEIVED // CHANNEL 01 // SIGNAL 98%
          </div>
        </div>

        {/* Error Handling State */}
        {hasError ? (
          <div className="w-full max-w-md p-6 bg-carbon-900 border border-racing-red clip-corner-br text-center my-8 z-40 shadow-2xl">
            <div className="text-racing-red font-heading font-black text-xl tracking-wider uppercase mb-2">
              ANALYSIS INTERRUPTED
            </div>
            <p className="text-xs text-telemetry-muted font-mono mb-6">
              Unable to complete driver state pipeline processing.
            </p>
            <div className="flex gap-4 justify-center font-mono">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-racing-red text-white text-xs font-bold uppercase clip-corner-br hover:bg-red-600 cursor-pointer"
              >
                RETRY ANALYSIS
              </button>
              <button
                onClick={() => navigate('/radio')}
                className="px-5 py-2.5 bg-carbon-950 border border-white/20 text-white text-xs font-bold uppercase clip-corner-br hover:border-white cursor-pointer"
              >
                RETURN TO RADIO
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Center F1 Circuit Track Loader Visual */}
            <RaceTrackLoader progressPercentage={progressPercentage} />

            {/* Live Audio Telemetry Waveform */}
            <div className="w-full max-w-xl my-2">
              <AudioWaveform isActive={!isComplete} isPlaying={!isComplete} />
            </div>

            {/* 5-Stage Sequential Pipeline List */}
            <ProcessingSteps steps={steps} />

            {/* Completion Banner */}
            <AnimatePresence>
              {isComplete && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-3 px-8 bg-racing-red/20 border-2 border-racing-red clip-corner-br text-center my-2 shadow-2xl z-40"
                >
                  <div className="font-heading font-black text-xl tracking-widest text-white uppercase glow-red-text">
                    ✓ ANALYSIS COMPLETE // DRIVER STATE READY
                  </div>
                  <div className="text-xs font-mono text-racing-cyan tracking-widest mt-1 uppercase">
                    NAVIGATING TO RACE ENGINEERING RESULTS DASHBOARD...
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </main>

      {/* Footer Status */}
      <footer className="w-full px-6 py-2 bg-carbon-900/60 border-t border-white/5 font-mono text-[10px] text-telemetry-muted flex items-center justify-between z-30">
        <div>AI PIPELINE ENGINE // F1 TELEMETRY</div>
        <div className="text-racing-green">STATUS: {isComplete ? 'READY' : 'PROCESSING'}</div>
        <div>SIMULATION ACTIVE</div>
      </footer>
    </div>
  );
};

export default AnalysisLoader;

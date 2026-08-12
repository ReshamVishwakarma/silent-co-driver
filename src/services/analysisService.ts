/**
 * Unified Analysis Service
 * Orchestrates ASR, Text, and Tone services with fallback to Demo/Mock pipeline.
 */

import { AnalysisResult } from '../types/analysis';
import { transcribeRadioAudio } from './asr';
import { classifyRadioText } from './textClassifier';
import { classifyDriverTone } from './toneClassifier';

export interface RunAnalysisParams {
  audioBlob?: Blob;
  useMockMode?: boolean;
}

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  id: 'telemetry-sample-01',
  timestamp: new Date().toISOString(),
  transcript: "Box this lap! Rear tires are completely gone, I cannot hit apex on Turn 4!",
  tone: 'ANXIOUS',
  toneConfidence: 0.94,
  category: 'TIRE_MANAGEMENT',
  urgency: 'HIGH',
  currentLap: 42,
  toneScores: [
    { tone: 'ANXIOUS', score: 0.94 },
    { tone: 'FRUSTRATED', score: 0.72 },
    { tone: 'AGGRESSIVE', score: 0.38 },
    { tone: 'CALM', score: 0.05 },
    { tone: 'FOCUSED', score: 0.20 },
    { tone: 'PANICKED', score: 0.12 },
  ],
  lapTimes: [
    { lap: 39, timeSeconds: 84.12, formattedTime: '1:24.120', deltaSeconds: 0.0, sector1: '28.1', sector2: '31.4', sector3: '24.6', driverStressScore: 35 },
    { lap: 40, timeSeconds: 84.85, formattedTime: '1:24.850', deltaSeconds: +0.73, sector1: '28.4', sector2: '31.7', sector3: '24.7', driverStressScore: 58 },
    { lap: 41, timeSeconds: 85.92, formattedTime: '1:25.920', deltaSeconds: +1.80, sector1: '29.1', sector2: '32.1', sector3: '24.7', driverStressScore: 82 },
    { lap: 42, timeSeconds: 86.41, formattedTime: '1:26.410', deltaSeconds: +2.29, sector1: '29.5', sector2: '32.3', sector3: '24.6', driverStressScore: 94 },
  ],
  telemetry: [
    { timestamp: '12:44:01', speedKmh: 312, gear: 8, throttle: 100, brake: 0, rpm: 11800, tireTempC: 114, heartRateBpm: 168 },
    { timestamp: '12:44:03', speedKmh: 142, gear: 3, throttle: 12, brake: 88, rpm: 9400, tireTempC: 119, heartRateBpm: 174 },
    { timestamp: '12:44:05', speedKmh: 205, gear: 5, throttle: 85, brake: 0, rpm: 10600, tireTempC: 122, heartRateBpm: 178 },
  ],
  insight: "High stress spike correlates with +1.8s lap degradation. Rear thermal degradation detected on Sector 2 exit.",
  recommendedAction: "Confirm PIT STOP for HARD compound on Lap 43. Advise driver to adjust brake bias +2% forward to manage rear surface heat.",
  engineerVoiceSummary: "Driver experiencing high anxiety over rear traction failure. Box strategy validated."
};

export async function runFullAnalysis(params: RunAnalysisParams): Promise<AnalysisResult> {
  const isEnvConfigured = Boolean(
    import.meta.env.VITE_ASR_ENDPOINT &&
    import.meta.env.VITE_TEXT_CLASSIFIER_ENDPOINT &&
    import.meta.env.VITE_TONE_CLASSIFIER_ENDPOINT
  );

  if (params.useMockMode || !isEnvConfigured || !params.audioBlob) {
    // Simulate real pipeline processing delay for realistic UX demo
    await new Promise((res) => setTimeout(res, 2200));
    return MOCK_ANALYSIS_RESULT;
  }

  try {
    const asrRes = await transcribeRadioAudio({ audioBlob: params.audioBlob });
    const [textRes, toneRes] = await Promise.all([
      classifyRadioText({ transcript: asrRes.transcript }),
      classifyDriverTone({ audioBlob: params.audioBlob, transcript: asrRes.transcript }),
    ]);

    return {
      ...MOCK_ANALYSIS_RESULT,
      id: `analysis-${Date.now()}`,
      timestamp: new Date().toISOString(),
      transcript: asrRes.transcript,
      tone: toneRes.primaryTone,
      toneConfidence: toneRes.confidence,
      toneScores: toneRes.scores,
      category: textRes.category,
      urgency: textRes.urgency,
    };
  } catch (error) {
    console.error('[Analysis Service] Endpoint error, falling back to mock result', error);
    return MOCK_ANALYSIS_RESULT;
  }
}

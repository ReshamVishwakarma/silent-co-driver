export type DriverTone = 'CALM' | 'ANXIOUS' | 'AGGRESSIVE' | 'PANICKED' | 'FRUSTRATED' | 'FOCUSED';

export interface ToneScore {
  tone: DriverTone;
  score: number; // 0 to 1
}

export interface LapTime {
  lap: number;
  timeSeconds: number;
  formattedTime: string;
  deltaSeconds: number;
  sector1: string;
  sector2: string;
  sector3: string;
  driverStressScore: number; // 0 - 100
}

export interface TelemetryPoint {
  timestamp: string;
  speedKmh: number;
  gear: number;
  throttle: number; // 0 - 100%
  brake: number; // 0 - 100%
  rpm: number;
  tireTempC: number;
  heartRateBpm: number;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  transcript: string;
  tone: DriverTone;
  toneConfidence: number; // 0 to 1
  toneScores: ToneScore[];
  category: 'TIRE_MANAGEMENT' | 'OVERTAKE_REQUEST' | 'ENGINE_ISSUE' | 'PIT_STRATEGY' | 'TRAFFIC_COMPLAINT' | 'GENERAL_RADIO';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  currentLap: number;
  lapTimes: LapTime[];
  telemetry: TelemetryPoint[];
  insight: string;
  recommendedAction: string;
  engineerVoiceSummary?: string;
}

export interface RadioAudioSample {
  id: string;
  driverName: string;
  driverNumber: number;
  team: string;
  circuit: string;
  audioUrl?: string;
  durationSeconds: number;
  mockResult: AnalysisResult;
}

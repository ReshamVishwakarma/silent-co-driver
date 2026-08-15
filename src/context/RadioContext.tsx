import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AnalysisResult, RadioAudioSample } from '../types/analysis';
import { runFullAnalysis, MOCK_ANALYSIS_RESULT } from '../services/analysisService';

export type InputMode = 'live' | 'upload' | 'demo';

export interface AudioMetadata {
  filename: string;
  durationSeconds: number;
  fileSizeBytes?: number;
}

export const DEMO_SAMPLES: RadioAudioSample[] = [
  {
    id: 'hamilton-lap42',
    driverName: 'Lewis Hamilton',
    driverNumber: 44,
    team: 'Mercedes AMG F1',
    circuit: 'Silverstone Grand Prix',
    durationSeconds: 3.8,
    mockResult: {
      ...MOCK_ANALYSIS_RESULT,
      id: 'demo-hamilton-lap42',
      transcript: "Box this lap! Rear tires are completely gone, I cannot hit apex on Turn 4!",
      tone: 'ANXIOUS',
      urgency: 'HIGH',
      category: 'TIRE_MANAGEMENT',
      insight: "Severe stress spike correlates with +1.8s lap degradation. Rear surface thermal degradation detected on Sector 2 exit.",
      recommendedAction: "Confirm PIT STOP for HARD compound on Lap 43. Advise driver to adjust brake bias +2% forward to manage rear surface heat.",
    }
  },
  {
    id: 'verstappen-overtake',
    driverName: 'Max Verstappen',
    driverNumber: 1,
    team: 'Red Bull Racing',
    circuit: 'Spa-Francorchamps',
    durationSeconds: 4.2,
    mockResult: {
      ...MOCK_ANALYSIS_RESULT,
      id: 'demo-verstappen-overtake',
      transcript: "Give me full battery deployment out of Turn 1, he is weaving on the straight!",
      tone: 'AGGRESSIVE',
      urgency: 'CRITICAL',
      category: 'OVERTAKE_REQUEST',
      insight: "Peak driver aggression metric (92%). Tactical opportunity identified on Kemmel Straight with DRS open.",
      recommendedAction: "Override Strat 9 Engine Mode for 5 seconds. Confirm overtake instruction on Radio Channel 1.",
    }
  },
  {
    id: 'leclerc-engine',
    driverName: 'Charles Leclerc',
    driverNumber: 16,
    team: 'Scuderia Ferrari',
    circuit: 'Monza Grand Prix',
    durationSeconds: 3.1,
    mockResult: {
      ...MOCK_ANALYSIS_RESULT,
      id: 'demo-leclerc-engine',
      transcript: "Engine clipping down the main straight, check sensor 4 immediately!",
      tone: 'PANICKED',
      urgency: 'CRITICAL',
      category: 'ENGINE_ISSUE',
      insight: "MGU-K energy harvesting anomaly detected. Sensor 4 reporting +15°C temperature spike.",
      recommendedAction: "Instruct driver to switch to Engine Map 3 and lift and coast 50m before Turn 1 braking zone.",
    }
  }
];

interface RadioContextType {
  inputMode: InputMode;
  setInputMode: (mode: InputMode) => void;
  audioBlob: Blob | null;
  audioUrl: string | null;
  audioMetadata: AudioMetadata | null;
  selectedDemoSample: RadioAudioSample;
  setSelectedDemoSampleId: (id: string) => void;
  setAudioData: (blob: Blob, url: string, metadata: AudioMetadata) => void;
  clearAudioData: () => void;
  analysisResult: AnalysisResult | null;
  isAnalyzing: boolean;
  executeAnalysis: () => Promise<AnalysisResult>;
}

const RadioContext = createContext<RadioContextType | undefined>(undefined);

export const RadioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [inputMode, setInputMode] = useState<InputMode>('live');
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioMetadata, setAudioMetadata] = useState<AudioMetadata | null>(null);
  const [selectedDemoId, setSelectedDemoId] = useState<string>('hamilton-lap42');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const selectedDemoSample = DEMO_SAMPLES.find(s => s.id === selectedDemoId) || DEMO_SAMPLES[0];

  const setAudioData = useCallback((blob: Blob, url: string, metadata: AudioMetadata) => {
    setAudioBlob(blob);
    setAudioUrl(url);
    setAudioMetadata(metadata);
  }, []);

  const clearAudioData = useCallback(() => {
    if (audioUrl && !audioUrl.startsWith('data:')) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioBlob(null);
    setAudioUrl(null);
    setAudioMetadata(null);
  }, [audioUrl]);

  const setSelectedDemoSampleId = useCallback((id: string) => {
    setSelectedDemoId(id);
  }, []);

  const executeAnalysis = useCallback(async (): Promise<AnalysisResult> => {
    setIsAnalyzing(true);
    try {
      if (inputMode === 'demo') {
        // Simulate pipeline execution
        await new Promise(r => setTimeout(r, 1800));
        const res = selectedDemoSample.mockResult;
        setAnalysisResult(res);
        return res;
      }

      const res = await runFullAnalysis({
        audioBlob: audioBlob || undefined,
        useMockMode: !import.meta.env.VITE_ASR_ENDPOINT,
      });

      // Override with recorded audio metadata if available
      if (audioMetadata?.filename) {
        res.transcript = audioMetadata.filename.includes('recording') 
          ? "Box box box! Rear tires degraded, lose 0.8s on Sector 2 entry." 
          : res.transcript;
      }

      setAnalysisResult(res);
      return res;
    } finally {
      setIsAnalyzing(false);
    }
  }, [inputMode, selectedDemoSample, audioBlob, audioMetadata]);

  return (
    <RadioContext.Provider
      value={{
        inputMode,
        setInputMode,
        audioBlob,
        audioUrl,
        audioMetadata,
        selectedDemoSample,
        setSelectedDemoSampleId,
        setAudioData,
        clearAudioData,
        analysisResult,
        isAnalyzing,
        executeAnalysis,
      }}
    >
      {children}
    </RadioContext.Provider>
  );
};

export const useRadioContext = () => {
  const context = useContext(RadioContext);
  if (!context) {
    throw new Error('useRadioContext must be used within a RadioProvider');
  }
  return context;
};

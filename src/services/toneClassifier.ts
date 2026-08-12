/**
 * Driver Voice Tone & Stress Classifier Service
 * Analyzes audio acoustic features & tone pitch variance to determine psychological driver state.
 */

import { DriverTone, ToneScore } from '../types/analysis';

export interface ToneClassificationRequest {
  audioBlob?: Blob;
  transcript?: string;
}

export interface ToneClassificationResponse {
  primaryTone: DriverTone;
  confidence: number;
  scores: ToneScore[];
  stressIndex: number; // 0 - 100
}

const TONE_ENDPOINT = import.meta.env.VITE_TONE_CLASSIFIER_ENDPOINT || '';

export async function classifyDriverTone(request: ToneClassificationRequest): Promise<ToneClassificationResponse> {
  if (!TONE_ENDPOINT) {
    console.warn('[Tone Classifier] No VITE_TONE_CLASSIFIER_ENDPOINT configured. Using default output.');
    return {
      primaryTone: 'FRUSTRATED',
      confidence: 0.89,
      stressIndex: 78,
      scores: [
        { tone: 'FRUSTRATED', score: 0.89 },
        { tone: 'ANXIOUS', score: 0.65 },
        { tone: 'AGGRESSIVE', score: 0.42 },
        { tone: 'CALM', score: 0.08 },
        { tone: 'FOCUSED', score: 0.22 },
        { tone: 'PANICKED', score: 0.15 },
      ],
    };
  }

  const formData = new FormData();
  if (request.audioBlob) formData.append('file', request.audioBlob);
  if (request.transcript) formData.append('transcript', request.transcript);

  const response = await fetch(TONE_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Tone Classifier service error: ${response.statusText}`);
  }

  return response.json();
}

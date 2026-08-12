/**
 * Automatic Speech Recognition (ASR) Service
 * Standardized boundary for converting radio audio input into transcript text.
 * Integrates with Hugging Face Whisper or custom ASR API endpoints.
 */

export interface AsrRequest {
  audioBlob: Blob;
  language?: string;
}

export interface AsrResponse {
  transcript: string;
  confidence: number;
  durationSeconds: number;
}

const ASR_ENDPOINT = import.meta.env.VITE_ASR_ENDPOINT || '';

export async function transcribeRadioAudio(request: AsrRequest): Promise<AsrResponse> {
  if (!ASR_ENDPOINT) {
    console.warn('[ASR Service] No VITE_ASR_ENDPOINT configured. Returning baseline result.');
    return {
      transcript: "Box this lap, tires are completely dead, I have no rear grip!",
      confidence: 0.96,
      durationSeconds: 3.4,
    };
  }

  const formData = new FormData();
  formData.append('file', request.audioBlob);

  const response = await fetch(ASR_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`ASR Service error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Driver Text Classifier Service
 * Classifies radio transcripts into operational race engineering categories.
 */

export interface TextClassificationRequest {
  transcript: string;
}

export interface TextClassificationResponse {
  category: 'TIRE_MANAGEMENT' | 'OVERTAKE_REQUEST' | 'ENGINE_ISSUE' | 'PIT_STRATEGY' | 'TRAFFIC_COMPLAINT' | 'GENERAL_RADIO';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  keywords: string[];
}

const TEXT_CLASSIFIER_ENDPOINT = import.meta.env.VITE_TEXT_CLASSIFIER_ENDPOINT || '';

export async function classifyRadioText(request: TextClassificationRequest): Promise<TextClassificationResponse> {
  if (!TEXT_CLASSIFIER_ENDPOINT) {
    console.warn('[Text Classifier] No VITE_TEXT_CLASSIFIER_ENDPOINT configured. Using default output.');
    return {
      category: 'TIRE_MANAGEMENT',
      urgency: 'HIGH',
      keywords: ['dead tires', 'box lap', 'no rear grip'],
    };
  }

  const response = await fetch(TEXT_CLASSIFIER_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Text Classifier service error: ${response.statusText}`);
  }

  return response.json();
}

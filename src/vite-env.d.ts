/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ASR_ENDPOINT: string
  readonly VITE_TEXT_CLASSIFIER_ENDPOINT: string
  readonly VITE_TONE_CLASSIFIER_ENDPOINT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'framer-motion';
declare module 'lucide-react';
declare module 'recharts';
declare module 'clsx';
declare module 'tailwind-merge';

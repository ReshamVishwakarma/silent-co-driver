import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRadioContext, DEMO_SAMPLES } from '../../context/RadioContext';
import AudioRecorder from './AudioRecorder';

export const TransmissionControls: React.FC = () => {
  const navigate = useNavigate();
  const {
    inputMode,
    setInputMode,
    audioMetadata,
    setAudioData,
    clearAudioData,
    selectedDemoSample,
    setSelectedDemoSampleId,
    executeAnalysis,
    isAnalyzing,
  } = useRadioContext();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleFileUpload = (file: File) => {
    setValidationError(null);
    if (!file.type.startsWith('audio/') && !file.name.match(/\.(mp3|wav|m4a|webm|ogg)$/i)) {
      setValidationError('INVALID FORMAT: Please upload an MP3, WAV, M4A, or WEBM radio audio file.');
      return;
    }

    const url = URL.createObjectURL(file);
    setAudioData(file, url, {
      filename: file.name,
      durationSeconds: Math.round(file.size / 16000) || 3.5,
      fileSizeBytes: file.size,
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyzeClick = async () => {
    setValidationError(null);

    if (inputMode !== 'demo' && !audioMetadata) {
      setValidationError('TRANSMISSION REQUIRED: Record live radio audio, load a file, or select a demo transmission.');
      return;
    }

    try {
      executeAnalysis();
      navigate('/analyzing');
    } catch (err) {
      setValidationError('ANALYSIS PIPELINE ERROR: Failed to execute analysis pipeline.');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-4 font-mono z-30 my-2">
      {/* 1. Mode Segmented Toggle */}
      <div className="flex items-center gap-1 bg-carbon-900 p-1 border border-white/10 clip-hud-badge">
        <button
          onClick={() => setInputMode('live')}
          className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            inputMode === 'live'
              ? 'bg-racing-red text-white shadow-md'
              : 'text-telemetry-muted hover:text-white'
          }`}
        >
          LIVE RADIO
        </button>
        <button
          onClick={() => setInputMode('upload')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            inputMode === 'upload'
              ? 'bg-racing-red text-white shadow-md'
              : 'text-telemetry-muted hover:text-white'
          }`}
        >
          LOAD AUDIO
        </button>
        <button
          onClick={() => setInputMode('demo')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            inputMode === 'demo'
              ? 'bg-racing-red text-white shadow-md'
              : 'text-telemetry-muted hover:text-white'
          }`}
        >
          DEMO TRANSMISSION
        </button>
      </div>

      {/* 2. Instructional Empty State Banner */}
      {validationError && (
        <div className="w-full p-3 bg-carbon-900 border-l-4 border-racing-red text-white text-xs font-mono rounded clip-corner-br flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-racing-red animate-pulse" />
            <span>{validationError}</span>
          </div>
          <button
            onClick={() => setValidationError(null)}
            className="text-telemetry-muted hover:text-white text-xs px-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* 3. Input Mode Sections */}
      {inputMode === 'live' && <AudioRecorder />}

      {inputMode === 'upload' && (
        <div className="w-full flex flex-col items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileUpload(e.target.files[0]);
              }
            }}
          />

          {!audioMetadata ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              aria-label="Load driver radio audio"
              className={`w-full p-6 bg-carbon-900/80 border-2 border-dashed ${
                dragActive ? 'border-racing-red bg-racing-red/10' : 'border-white/20 hover:border-racing-red/60'
              } clip-corner-br flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200`}
            >
              <div className="w-9 h-9 rounded-full bg-racing-red/10 border border-racing-red/40 flex items-center justify-center text-racing-red font-bold text-base mb-1">
                ↑
              </div>
              <div className="font-heading font-bold text-sm text-white tracking-widest uppercase">
                LOAD RADIO TRANSMISSION
              </div>
              <div className="text-[11px] text-telemetry-muted">
                SELECT OR DROP AUDIO FILE (.MP3, .WAV, .M4A, .WEBM)
              </div>
            </div>
          ) : (
            <div className="w-full p-4 bg-carbon-900 border border-racing-green/60 clip-corner-br flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-racing-green" />
                  TRANSMISSION LOADED
                </div>
                <div className="text-[11px] text-telemetry-muted font-mono mt-1">
                  {audioMetadata.filename} ({Math.round((audioMetadata.fileSizeBytes || 0) / 1024)} KB)
                </div>
              </div>
              <button
                onClick={clearAudioData}
                className="px-3 py-1.5 bg-carbon-950 border border-white/20 text-white/70 hover:text-racing-red text-[10px] font-bold uppercase rounded cursor-pointer"
              >
                REMOVE
              </button>
            </div>
          )}
        </div>
      )}

      {inputMode === 'demo' && (
        <div className="w-full p-4 bg-carbon-900/90 border border-white/10 clip-corner-br flex flex-col gap-3">
          <div className="text-xs font-bold text-white tracking-widest uppercase flex items-center gap-2">
            <span className="w-2 h-2 bg-racing-amber rounded-full animate-pulse" />
            SELECT DEMO RADIO TRANSMISSION (HACKATHON MODE)
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {DEMO_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => setSelectedDemoSampleId(sample.id)}
                className={`p-3 text-left border text-xs clip-hud-badge transition-all duration-200 cursor-pointer ${
                  selectedDemoSample.id === sample.id
                    ? 'bg-racing-red/20 border-racing-red text-white shadow-md'
                    : 'bg-carbon-950 border-white/10 text-telemetry-muted hover:border-white/30'
                }`}
              >
                <div className="font-bold text-white mb-0.5">{sample.driverName}</div>
                <div className="text-[10px] text-racing-cyan font-mono">{sample.circuit}</div>
                <div className="text-[9px] text-telemetry-muted mt-1 truncate">
                  "{sample.mockResult.transcript}"
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Primary Analyze CTA */}
      <button
        onClick={handleAnalyzeClick}
        disabled={isAnalyzing}
        aria-label="Analyze transmission"
        className="group relative w-full py-4 bg-carbon-900 border-2 border-racing-red hover:bg-racing-red text-white font-mono clip-corner-br shadow-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-racing-red cursor-pointer flex items-center justify-center gap-3 mt-1"
      >
        <span className="w-2.5 h-2.5 bg-racing-red group-hover:bg-white animate-pulse" />
        <span className="font-heading font-black text-lg md:text-xl tracking-wider text-white uppercase group-hover:text-white">
          {isAnalyzing ? 'RUNNING AI PIPELINE...' : 'ANALYZE TRANSMISSION →'}
        </span>
      </button>
    </div>
  );
};

export default TransmissionControls;

import React, { useState, useRef, useEffect } from 'react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { useRadioContext } from '../../context/RadioContext';

export const AudioRecorder: React.FC = () => {
  const { isRecording, recordingTime, audioBlob, audioUrl, startRecording, stopRecording, clearAudio } =
    useAudioRecorder();
  const { setAudioData, clearAudioData: clearContextAudio } = useRadioContext();

  const [isPlaying, setIsPlaying] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync recorder blob with RadioContext
  useEffect(() => {
    if (audioBlob && audioUrl) {
      setAudioData(audioBlob, audioUrl, {
        filename: `live-radio-recording-${Date.now()}.webm`,
        durationSeconds: recordingTime || 4.0,
        fileSizeBytes: audioBlob.size,
      });
    }
  }, [audioBlob, audioUrl, recordingTime, setAudioData]);

  const handleStart = async () => {
    setMicError(null);
    try {
      clearAudio();
      clearContextAudio();
      await startRecording();
    } catch (err: any) {
      setMicError('RADIO LINK ERROR: Microphone permission denied or device unavailable.');
    }
  };

  const handleStop = () => {
    stopRecording();
  };

  const handlePlayToggle = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `0${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 font-mono z-30">
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}

      {/* Microphone Permission Error Banner */}
      {micError && (
        <div className="w-full p-3 bg-racing-red/20 border border-racing-red text-racing-red text-xs rounded clip-corner-br flex items-center justify-between">
          <span>{micError}</span>
          <button
            onClick={handleStart}
            className="px-3 py-1 bg-racing-red text-white text-[10px] font-bold uppercase rounded hover:bg-red-600 transition-colors"
          >
            RETRY
          </button>
        </div>
      )}

      {/* Recording Control Button Bar */}
      <div className="flex flex-wrap items-center justify-center gap-4 w-full">
        {!isRecording && !audioBlob && (
          <button
            onClick={handleStart}
            aria-label="Start recording driver radio"
            className="group px-6 py-3 bg-racing-red hover:bg-red-600 text-white font-heading font-black text-sm tracking-wider uppercase clip-corner-br flex items-center gap-2 shadow-lg transition-all duration-200 cursor-pointer"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            START LIVE RECORDING
          </button>
        )}

        {isRecording && (
          <div className="flex items-center gap-4">
            <button
              onClick={handleStop}
              aria-label="Stop recording driver radio"
              className="px-6 py-3 bg-racing-amber hover:bg-yellow-500 text-black font-heading font-black text-sm tracking-wider uppercase clip-corner-br flex items-center gap-2 shadow-lg transition-all duration-200 cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping" />
              STOP TRANSMISSION ({formatTime(recordingTime)})
            </button>
          </div>
        )}

        {audioBlob && !isRecording && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePlayToggle}
              aria-label="Play recorded radio transmission"
              className="px-5 py-2.5 bg-carbon-900 border border-racing-green text-racing-green hover:bg-racing-green hover:text-black font-bold text-xs tracking-wider uppercase clip-hud-badge transition-colors duration-200 cursor-pointer"
            >
              {isPlaying ? 'PAUSE PLAYBACK' : 'PLAY TRANSMISSION'}
            </button>

            <button
              onClick={handleStart}
              aria-label="Record driver radio again"
              className="px-5 py-2.5 bg-carbon-900 border border-white/20 text-white hover:border-racing-red hover:text-racing-red font-bold text-xs tracking-wider uppercase clip-hud-badge transition-colors duration-200 cursor-pointer"
            >
              RECORD AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioRecorder;

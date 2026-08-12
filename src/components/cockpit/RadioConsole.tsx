import React from 'react';
import { motion } from 'framer-motion';

interface RadioConsoleProps {
  status: 'IDLE' | 'RECORDING' | 'READY' | 'PROCESSING';
  frequency?: string;
  driverName?: string;
}

export const RadioConsole: React.FC<RadioConsoleProps> = ({
  status,
  frequency = '148.450 MHz',
  driverName = 'CAR 44 // HAMILTON',
}) => {
  const isRecording = status === 'RECORDING';
  const isReady = status === 'READY';
  const isProcessing = status === 'PROCESSING';

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center justify-center p-6 bg-carbon-900/60 border border-white/10 clip-corner-br shadow-2xl z-20">
      {/* HUD Header Bar */}
      <div className="w-full flex items-center justify-between border-b border-white/10 pb-3 mb-6 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-racing-red clip-corner-br" />
          <span className="font-heading font-bold text-sm text-white tracking-widest uppercase">
            RACE RADIO
          </span>
        </div>
        <div className="text-[10px] text-telemetry-muted tracking-widest uppercase">
          CHANNEL 01 // DRIVER LINK
        </div>
      </div>

      {/* Main Polygonal Telemetry Communication Ring */}
      <div className="relative w-48 h-48 md:w-60 md:h-60 flex items-center justify-center my-2">
        {/* Outer Rotating HUD Ring */}
        <motion.div
          className={`absolute inset-0 rounded-full border-2 border-dashed ${
            isRecording
              ? 'border-racing-red shadow-[0_0_20px_rgba(225,6,0,0.5)]'
              : isProcessing
              ? 'border-racing-amber shadow-[0_0_20px_rgba(255,183,3,0.5)]'
              : isReady
              ? 'border-racing-green'
              : 'border-white/20'
          }`}
          animate={
            isRecording || isProcessing
              ? { rotate: 360 }
              : { rotate: [0, 180, 360] }
          }
          transition={{
            duration: isRecording ? 6 : isProcessing ? 3 : 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Inner Pulse Ring */}
        <motion.div
          className={`absolute w-36 h-36 md:w-44 md:h-44 rounded-full bg-carbon-950 border ${
            isRecording
              ? 'border-racing-red bg-racing-red/10'
              : isProcessing
              ? 'border-racing-amber bg-racing-amber/10'
              : isReady
              ? 'border-racing-green bg-racing-green/10'
              : 'border-white/10'
          }`}
          animate={
            isRecording
              ? { scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }
              : { scale: 1 }
          }
          transition={{ duration: 1.2, repeat: Infinity }}
        />

        {/* Central Display Content */}
        <div className="relative z-10 text-center font-mono flex flex-col items-center px-4">
          <div className="text-[10px] text-telemetry-muted tracking-widest uppercase mb-1">
            {driverName}
          </div>

          <div className="text-sm md:text-base font-heading font-black tracking-wider text-white uppercase mb-1">
            {isRecording ? (
              <span className="text-racing-red animate-pulse flex items-center gap-1.5 justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-racing-red animate-ping" />
                ● LIVE RADIO
              </span>
            ) : isProcessing ? (
              <span className="text-racing-amber animate-pulse">
                ANALYZING...
              </span>
            ) : isReady ? (
              <span className="text-racing-green">
                TRANSMISSION READY
              </span>
            ) : (
              <span className="text-white/80">RADIO STANDBY</span>
            )}
          </div>

          <div className="text-[11px] font-mono text-racing-cyan tracking-widest">
            {frequency}
          </div>
        </div>

        {/* Crosshair Corner Marks */}
        <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-racing-red/60" />
        <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-racing-red/60" />
        <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-racing-red/60" />
        <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-racing-red/60" />
      </div>

      {/* Footer Frequency Metric */}
      <div className="w-full flex items-center justify-between text-[10px] font-mono text-telemetry-muted border-t border-white/10 pt-3 mt-4">
        <span>FREQ: {frequency}</span>
        <span>CODEC: OPUS 48KHZ</span>
        <span className="text-racing-green">GAIN: +3.2dB</span>
      </div>
    </div>
  );
};

export default RadioConsole;

import React from 'react';
import { motion } from 'framer-motion';

export type StepState = 'WAITING' | 'PROCESSING' | 'COMPLETE';

export interface StepItem {
  id: string;
  label: string;
  description: string;
  state: StepState;
}

interface ProcessingStepsProps {
  steps: StepItem[];
}

export const ProcessingSteps: React.FC<ProcessingStepsProps> = ({ steps }) => {
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-2.5 font-mono text-xs z-30 my-4">
      {steps.map((step, index) => {
        const isProcessing = step.state === 'PROCESSING';
        const isComplete = step.state === 'COMPLETE';

        return (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`p-3 bg-carbon-900/90 border clip-corner-br flex items-center justify-between transition-all duration-300 ${
              isComplete
                ? 'border-racing-green/50 bg-carbon-900'
                : isProcessing
                ? 'border-racing-red shadow-[0_0_15px_rgba(225,6,0,0.3)] bg-racing-red/10'
                : 'border-white/10 opacity-50'
            }`}
          >
            {/* Step Label & Sub-description */}
            <div className="flex items-center gap-3">
              <span
                className={`font-bold font-mono text-[11px] w-6 ${
                  isComplete
                    ? 'text-racing-green'
                    : isProcessing
                    ? 'text-racing-red'
                    : 'text-telemetry-muted'
                }`}
              >
                0{index + 1}
              </span>
              <div>
                <div
                  className={`font-heading font-black text-sm tracking-wider uppercase ${
                    isComplete
                      ? 'text-white'
                      : isProcessing
                      ? 'text-white'
                      : 'text-telemetry-muted'
                  }`}
                >
                  {step.label}
                </div>
                <div className="text-[10px] text-telemetry-muted">
                  {step.description}
                </div>
              </div>
            </div>

            {/* Step Status Badge */}
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase">
              {isComplete && (
                <span className="flex items-center gap-1.5 text-racing-green">
                  <span className="w-2 h-2 rounded-full bg-racing-green" />
                  ✓ COMPLETE
                </span>
              )}

              {isProcessing && (
                <span className="flex items-center gap-1.5 text-racing-red animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-racing-red animate-ping" />
                  PROCESSING...
                </span>
              )}

              {step.state === 'WAITING' && (
                <span className="flex items-center gap-1.5 text-telemetry-muted">
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  WAITING
                </span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ProcessingSteps;

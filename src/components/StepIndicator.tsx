'use client';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const STEPS = ['Project Type', 'Location & Details', 'Your Results'];

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8 no-print">
      {STEPS.slice(0, totalSteps).map((label, idx) => {
        const step = idx + 1;
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;
        return (
          <div key={step} className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  isCompleted
                    ? 'bg-blue-700 text-white'
                    : isActive
                    ? 'bg-blue-700 text-white ring-4 ring-blue-100'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isCompleted ? '✓' : step}
              </div>
              <span
                className={`text-sm font-medium hidden sm:block ${
                  isActive ? 'text-blue-700' : isCompleted ? 'text-slate-600' : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
            {idx < totalSteps - 1 && (
              <div
                className={`w-12 h-0.5 mx-1 ${
                  isCompleted ? 'bg-blue-700' : 'bg-slate-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

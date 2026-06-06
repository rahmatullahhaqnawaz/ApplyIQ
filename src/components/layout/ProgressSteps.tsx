const STEPS = [
  { label: "Email", short: "1" },
  { label: "Upload", short: "2" },
  { label: "Process", short: "3" },
  { label: "Review", short: "4" },
  { label: "Profile", short: "5" },
];

interface ProgressStepsProps {
  currentStep: number;
  className?: string;
}

export function ProgressSteps({ currentStep, className = "" }: ProgressStepsProps) {
  return (
    <nav aria-label="Onboarding progress" className={className}>
      <ol className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <li key={step.label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300 ${
                    isComplete
                      ? "bg-brand-600 text-white shadow-md shadow-brand-600/30"
                      : isCurrent
                        ? "bg-brand-600 text-white ring-4 ring-brand-100 shadow-md shadow-brand-600/30"
                        : "bg-slate-100 text-slate-400"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isComplete ? (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step.short
                  )}
                </div>
                <span
                  className={`hidden text-xs font-medium sm:block ${
                    isCurrent ? "text-brand-700" : isComplete ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-colors duration-300 ${
                    stepNumber < currentStep ? "bg-brand-500" : "bg-slate-200"
                  }`}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

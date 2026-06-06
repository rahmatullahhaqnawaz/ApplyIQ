"use client";

const STEPS = [
  { id: "parse", label: "Parsing CV", description: "Reading document structure" },
  { id: "skills", label: "Extracting Skills", description: "Identifying technical abilities" },
  { id: "experience", label: "Identifying Experience", description: "Mapping work history" },
  { id: "profile", label: "Building Profile", description: "Assembling your profile" },
];

interface ProcessingStepsProps {
  currentIndex: number;
  completed: boolean;
}

export function ProcessingSteps({ currentIndex, completed }: ProcessingStepsProps) {
  return (
    <div className="space-y-4">
      {STEPS.map((step, index) => {
        const isDone = completed || index < currentIndex;
        const isActive = !completed && index === currentIndex;
        const isPending = !completed && index > currentIndex;

        return (
          <div
            key={step.id}
            className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-500 ${
              isActive
                ? "border-brand-300 bg-brand-50 shadow-sm"
                : isDone
                  ? "border-emerald-200 bg-emerald-50/50"
                  : "border-slate-200 bg-slate-50/50 opacity-60"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                isDone
                  ? "bg-emerald-500 text-white"
                  : isActive
                    ? "bg-brand-600 text-white"
                    : "bg-slate-200 text-slate-400"
              }`}
            >
              {isDone ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : isActive ? (
                <svg className="h-5 w-5 animate-spin-slow" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <span className="text-sm font-semibold">{index + 1}</span>
              )}
            </div>

            <div className="flex-1">
              <p
                className={`font-semibold ${
                  isPending ? "text-slate-400" : isDone ? "text-emerald-800" : "text-slate-900"
                }`}
              >
                {step.label}
              </p>
              <p
                className={`text-sm ${
                  isPending ? "text-slate-400" : isDone ? "text-emerald-600" : "text-slate-500"
                }`}
              >
                {isDone ? "Complete" : isActive ? step.description : "Waiting…"}
              </p>
            </div>

            {isActive && (
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StepLayout } from "@/components/layout/StepLayout";
import { ProcessingSteps } from "@/components/processing/ProcessingSteps";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MOCK_EXTRACTED_PROFILE } from "@/lib/mock-data";
import { getEmail, saveDraftProfile } from "@/lib/profile-store";

const STEP_DURATION = 1200;
const TOTAL_STEPS = 4;

export default function ProcessingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!getEmail()) {
      router.replace("/onboarding");
      return;
    }

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setCurrentStep(step);
      setProgress(Math.round((step / TOTAL_STEPS) * 100));

      if (step >= TOTAL_STEPS) {
        clearInterval(interval);
        setCompleted(true);
        setProgress(100);

        const profile = { ...MOCK_EXTRACTED_PROFILE };
        const email = getEmail();
        if (email) profile.email = email;

        saveDraftProfile(profile);

        setTimeout(() => router.push("/review"), 800);
      }
    }, STEP_DURATION);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <StepLayout
      currentStep={3}
      title="Processing your CV"
      description="We're analyzing your resume and extracting key information. This usually takes a few seconds."
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="h-20 w-20 animate-pulse-ring rounded-full bg-brand-100" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="h-10 w-10 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </div>
          </div>
        </div>

        <ProgressBar
          value={progress}
          showPercentage
          label="Overall progress"
          size="lg"
          className="mb-8"
        />

        <ProcessingSteps currentIndex={currentStep} completed={completed} />

        {completed && (
          <p className="mt-6 text-center text-sm font-medium text-emerald-600 animate-fade-in">
            Processing complete! Redirecting to review…
          </p>
        )}
      </div>
    </StepLayout>
  );
}

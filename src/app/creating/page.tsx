"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Logo } from "@/components/Logo";
import {
  addActivity,
  getDraftProfile,
  getEmail,
  getUserProfile,
  saveUserProfile,
} from "@/lib/profile-store";
import type { UserProfile } from "@/types/profile";

const CREATION_STEPS = [
  "Validating your information",
  "Structuring profile data",
  "Generating professional summary",
  "Finalizing your profile",
];

export default function CreatingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const draft = getDraftProfile();
    if (!draft) {
      router.replace("/onboarding");
      return;
    }

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setCurrentStep(step);
      setProgress(Math.round((step / CREATION_STEPS.length) * 100));

      if (step >= CREATION_STEPS.length) {
        clearInterval(interval);
        setCompleted(true);
        setProgress(100);

        const existing = getUserProfile();
        const userProfile: UserProfile = {
          ...draft,
          id: existing?.id ?? crypto.randomUUID(),
          createdAt: existing?.createdAt ?? new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        if (!userProfile.email) {
          const sessionEmail = getEmail();
          if (sessionEmail) userProfile.email = sessionEmail;
        }

        saveUserProfile(userProfile);
        addActivity("Profile created from CV");

        setTimeout(() => router.push("/profile"), 1000);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-brand-50/80 via-white to-white px-6">
      <div className="mb-12 animate-fade-in">
        <Logo size="md" />
      </div>

      <div className="w-full max-w-md animate-scale-in">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="h-24 w-24 animate-pulse-ring rounded-full bg-brand-100" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="h-12 w-12 text-brand-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="text-center text-2xl font-bold text-slate-900">
            Creating your profile
          </h1>
          <p className="mt-2 text-center text-slate-600">
            {completed
              ? "Your profile is ready!"
              : "This will only take a moment…"}
          </p>

          <ProgressBar
            value={progress}
            showPercentage
            className="mt-8"
            size="lg"
          />

          <ul className="mt-8 space-y-3">
            {CREATION_STEPS.map((step, index) => {
              const isDone = completed || index < currentStep;
              const isActive = !completed && index === currentStep;

              return (
                <li
                  key={step}
                  className={`flex items-center gap-3 text-sm transition-all duration-300 ${
                    isDone
                      ? "text-emerald-700"
                      : isActive
                        ? "font-medium text-slate-900"
                        : "text-slate-400"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      isDone
                        ? "bg-emerald-500 text-white"
                        : isActive
                          ? "bg-brand-600 text-white"
                          : "bg-slate-200"
                    }`}
                  >
                    {isDone ? (
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : isActive ? (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    ) : null}
                  </span>
                  {step}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </main>
  );
}

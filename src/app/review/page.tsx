"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { StepLayout } from "@/components/layout/StepLayout";
import { ExtractedFieldsForm } from "@/components/verify/ExtractedFieldsForm";
import {
  getDraftProfile,
  getEmail,
  saveDraftProfile,
} from "@/lib/profile-store";
import { validateProfile } from "@/lib/validation";
import type { ExtractedProfile } from "@/types/profile";

export default function ReviewPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ExtractedProfile | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const draft = getDraftProfile();
    if (!draft) {
      router.replace("/onboarding");
      return;
    }
    setProfile(draft);
    setReady(true);
  }, [router]);

  function handleSave() {
    if (!profile) return;
    const validationErrors = validateProfile(profile);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    saveDraftProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleConfirm() {
    if (!profile) return;
    const validationErrors = validateProfile(profile);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const email = getEmail();
    const finalProfile = email && !profile.email ? { ...profile, email } : profile;
    saveDraftProfile(finalProfile);
    router.push("/creating");
  }

  if (!ready || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
          <p className="text-slate-500">Loading extracted data…</p>
        </div>
      </main>
    );
  }

  return (
    <StepLayout
      currentStep={4}
      title="Review your information"
      description="We extracted this from your CV. Review each field, make corrections, and confirm when everything looks right."
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <ExtractedFieldsForm
          profile={profile}
          onChange={setProfile}
          errors={errors}
        />
      </div>

      {saved && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 animate-fade-in"
        >
          Changes saved successfully.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" href="/processing">
          Back
        </Button>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary" onClick={handleSave}>
            Save changes
          </Button>
          <Button onClick={handleConfirm}>Confirm information</Button>
        </div>
      </div>
    </StepLayout>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { ProfileDashboard } from "@/components/profile/ProfileDashboard";
import {
  addActivity,
  getRecentActivity,
  getUserProfile,
  loadProfileForEditing,
} from "@/lib/profile-store";
import type { UserProfile } from "@/types/profile";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activities, setActivities] = useState(getRecentActivity());
  const [downloading, setDownloading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = getUserProfile();
    if (!saved) {
      router.replace("/onboarding");
      return;
    }
    setProfile(saved);
    setActivities(getRecentActivity());
    setReady(true);
  }, [router]);

  function handleDownload() {
    if (!profile) return;
    setDownloading(true);

    const content = [
      `APPLYIQ PROFILE`,
      `================`,
      ``,
      `${profile.fullName}`,
      profile.professionalTitle,
      ``,
      `Email: ${profile.email}`,
      `Phone: ${profile.phone}`,
      `Location: ${profile.location}`,
      ``,
      `ABOUT`,
      profile.summary,
      ``,
      `SKILLS`,
      profile.skills.join(", "),
      ``,
      `EXPERIENCE`,
      ...profile.experience.map(
        (e) => `${e.role} at ${e.company} (${e.startDate} - ${e.endDate})`
      ),
      ``,
      `EDUCATION`,
      ...profile.education.map(
        (e) => `${e.degree} — ${e.institution}`
      ),
      ``,
      `PROJECTS`,
      ...profile.projects.map((p) => `${p.name}: ${p.description}`),
      ``,
      `CERTIFICATIONS`,
      profile.certifications.join(", "),
      ``,
      `LANGUAGES`,
      profile.languages.join(", "),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.fullName.replace(/\s+/g, "_")}_profile.txt`;
    a.click();
    URL.revokeObjectURL(url);

    addActivity("Profile downloaded");
    setActivities(getRecentActivity());
    setDownloading(false);
  }

  if (!ready || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
          <p className="text-slate-500">Loading your profile…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Logo size="sm" />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                loadProfileForEditing();
                router.push("/review");
              }}
            >
              Edit profile
            </Button>
            <Button
              variant="secondary"
              onClick={handleDownload}
              disabled={downloading}
            >
              {downloading ? "Downloading…" : "Download profile"}
            </Button>
            <Button href="/onboarding">Upload new CV</Button>
          </div>
        </header>

        <ProfileDashboard profile={profile} activities={activities} />
      </div>
    </main>
  );
}

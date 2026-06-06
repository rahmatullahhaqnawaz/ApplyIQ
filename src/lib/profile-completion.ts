import type { ExtractedProfile } from "@/types/profile";

export function calculateProfileCompletion(profile: ExtractedProfile): number {
  const checks = [
    profile.fullName.trim().length > 0,
    profile.email.trim().length > 0,
    profile.phone.trim().length > 0,
    profile.professionalTitle.trim().length > 0,
    profile.summary.trim().length > 0,
    profile.skills.length > 0,
    profile.education.length > 0,
    profile.experience.length > 0,
    profile.projects.length > 0,
    profile.certifications.length > 0,
    profile.languages.length > 0,
  ];

  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
}

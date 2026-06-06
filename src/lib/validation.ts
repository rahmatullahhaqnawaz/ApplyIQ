import type { ExtractedProfile } from "@/types/profile";

export function validateProfile(profile: ExtractedProfile): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!profile.fullName.trim()) {
    errors.fullName = "Name is required.";
  }

  if (!profile.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!profile.professionalTitle.trim()) {
    errors.professionalTitle = "Professional title is required.";
  }

  return errors;
}

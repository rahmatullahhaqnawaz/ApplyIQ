import type { ActivityItem, ExtractedProfile, UserProfile } from "@/types/profile";

const DRAFT_KEY = "applyiq_draft_profile";
const PROFILE_KEY = "applyiq_user_profile";
const EMAIL_KEY = "applyiq_user_email";
const ACTIVITY_KEY = "applyiq_recent_activity";

export function saveEmail(email: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(EMAIL_KEY, email);
}

export function getEmail(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(EMAIL_KEY) ?? "";
}

export function saveDraftProfile(profile: ExtractedProfile): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(profile));
}

export function getDraftProfile(): ExtractedProfile | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(DRAFT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ExtractedProfile;
  } catch {
    return null;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  sessionStorage.removeItem(DRAFT_KEY);
}

export function getUserProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function loadProfileForEditing(): ExtractedProfile | null {
  const draft = getDraftProfile();
  if (draft) return draft;

  const saved = getUserProfile();
  if (!saved) return null;

  const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...extracted } = saved;
  saveDraftProfile(extracted);
  return extracted;
}

export function addActivity(action: string): void {
  if (typeof window === "undefined") return;
  const items = getRecentActivity();
  const entry: ActivityItem = {
    id: crypto.randomUUID(),
    action,
    timestamp: new Date().toISOString(),
  };
  sessionStorage.setItem(ACTIVITY_KEY, JSON.stringify([entry, ...items].slice(0, 10)));
}

export function getRecentActivity(): ActivityItem[] {
  if (typeof window === "undefined") return [];
  const raw = sessionStorage.getItem(ACTIVITY_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ActivityItem[];
  } catch {
    return [];
  }
}

export function clearProfileData(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(DRAFT_KEY);
  sessionStorage.removeItem(PROFILE_KEY);
  sessionStorage.removeItem(EMAIL_KEY);
  sessionStorage.removeItem(ACTIVITY_KEY);
}

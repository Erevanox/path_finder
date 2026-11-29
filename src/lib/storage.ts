import type { Profile } from "@/types/career";

const PROFILE_KEY = "pathfinder.profile.v1";
const COMPLETED_KEY = "pathfinder.completed.v1";

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch (error) {
    console.error("Could not load the saved Pathfinder profile.", error);
    return null;
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadCompletedTasks(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch (error) {
    console.error("Could not load saved Pathfinder milestones.", error);
    return [];
  }
}

export function saveCompletedTasks(taskIds: string[]) {
  localStorage.setItem(COMPLETED_KEY, JSON.stringify(taskIds));
}

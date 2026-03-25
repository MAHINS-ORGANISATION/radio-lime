import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  onboarding: 'limecast_onboarding_v1',
  themePref: 'limecast_theme_pref_v1',
  profile: 'limecast_profile_v1',
} as const;

export type ThemePreference = 'system' | 'light' | 'dark';

export async function getOnboardingDone(): Promise<boolean> {
  const v = await AsyncStorage.getItem(KEYS.onboarding);
  return v === '1';
}

export async function setOnboardingDone(): Promise<void> {
  await AsyncStorage.setItem(KEYS.onboarding, '1');
}

export async function getThemePreference(): Promise<ThemePreference> {
  const v = await AsyncStorage.getItem(KEYS.themePref);
  if (v === 'light' || v === 'dark' || v === 'system') return v;
  return 'system';
}

export async function setThemePreference(pref: ThemePreference): Promise<void> {
  await AsyncStorage.setItem(KEYS.themePref, pref);
}

export type StoredProfile = {
  displayName: string;
  email: string;
  phone: string;
  organization: string;
  emoji: string;
  updatedAt: string;
};

export async function getProfile(): Promise<StoredProfile | null> {
  const raw = await AsyncStorage.getItem(KEYS.profile);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredProfile;
  } catch {
    return null;
  }
}

export async function saveProfile(p: StoredProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.profile, JSON.stringify(p));
}

export async function clearProfile(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.profile);
}

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';
import { getThemePreference, setThemePreference, type ThemePreference } from '@/lib/storage';

type ColorSet = (typeof Colors)['light'] | (typeof Colors)['dark'];

type Ctx = {
  preference: ThemePreference;
  setPreference: (p: ThemePreference) => Promise<void>;
  colorScheme: 'light' | 'dark';
  colors: ColorSet;
};

const ThemePreferenceContext = createContext<Ctx | null>(null);

export function ThemePreferenceProvider({ children }: { children: React.ReactNode }) {
  const system = useSystemColorScheme();
  const [preference, setPrefState] = useState<ThemePreference>('system');

  useEffect(() => {
    let alive = true;
    (async () => {
      const p = await getThemePreference();
      if (alive) setPrefState(p);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const setPreference = useCallback(async (p: ThemePreference) => {
    setPrefState(p);
    await setThemePreference(p);
  }, []);

  const colorScheme: 'light' | 'dark' =
    preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;

  const value = useMemo<Ctx>(
    () => ({
      preference,
      setPreference,
      colorScheme,
      colors: Colors[colorScheme],
    }),
    [preference, setPreference, colorScheme]
  );

  return <ThemePreferenceContext.Provider value={value}>{children}</ThemePreferenceContext.Provider>;
}

export function useLimeTheme() {
  const c = useContext(ThemePreferenceContext);
  if (!c) throw new Error('useLimeTheme must be used within ThemePreferenceProvider');
  return c;
}

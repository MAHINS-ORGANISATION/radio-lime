import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { clearProfile, getProfile, saveProfile, type StoredProfile } from '@/lib/storage';

type Ctx = {
  profile: StoredProfile | null;
  hasProfile: boolean;
  loading: boolean;
  upsertProfile: (p: Omit<StoredProfile, 'updatedAt'>) => Promise<void>;
  removeProfile: () => Promise<void>;
  refresh: () => Promise<void>;
};

const ProfileContext = createContext<Ctx | null>(null);

function isValidProfile(p: StoredProfile | null): boolean {
  return !!p && p.displayName.trim().length > 0;
}

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<StoredProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const p = await getProfile();
    setProfile(p);
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      await refresh();
      if (alive) setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [refresh]);

  const upsertProfile = useCallback(async (p: Omit<StoredProfile, 'updatedAt'>) => {
    const next: StoredProfile = {
      ...p,
      updatedAt: new Date().toISOString(),
    };
    await saveProfile(next);
    setProfile(next);
  }, []);

  const removeProfile = useCallback(async () => {
    await clearProfile();
    setProfile(null);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      profile,
      hasProfile: isValidProfile(profile),
      loading,
      upsertProfile,
      removeProfile,
      refresh,
    }),
    [profile, loading, upsertProfile, removeProfile, refresh]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const c = useContext(ProfileContext);
  if (!c) throw new Error('useProfile must be used within ProfileProvider');
  return c;
}

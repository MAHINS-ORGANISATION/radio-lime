import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLimeTheme } from '@/contexts/theme-preference';
import { getOnboardingDone } from '@/lib/storage';

export default function Index() {
  const { colors } = useLimeTheme();
  const insets = useSafeAreaInsets();
  const [done, setDone] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const d = await getOnboardingDone();
      if (alive) setDone(d);
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (done === null) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  if (!done) return <Redirect href="/onboarding" />;
  return <Redirect href="/(main)/(tabs)" />;
}

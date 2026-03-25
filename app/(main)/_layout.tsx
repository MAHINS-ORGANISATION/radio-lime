import { Drawer } from 'expo-router/drawer';

import { LimeDrawerContent } from '@/components/lime-drawer-content';
import { useLimeTheme } from '@/contexts/theme-preference';

export default function MainDrawerLayout() {
  const { colors } = useLimeTheme();

  return (
    <Drawer
      drawerContent={(props) => <LimeDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 308,
          backgroundColor: colors.background,
        },
        overlayColor: 'rgba(0,0,0,0.45)',
      }}>
      <Drawer.Screen name="(tabs)" options={{ title: 'LimeCast' }} />
      <Drawer.Screen name="profile" options={{ title: 'Profile' }} />
      <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
      <Drawer.Screen name="privacy" options={{ title: 'Privacy' }} />
      <Drawer.Screen name="app-info" options={{ title: 'App info' }} />
    </Drawer>
  );
}

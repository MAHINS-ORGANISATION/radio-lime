/**
 * Resolves theme colors from the user's appearance preference (Settings),
 * not only the OS color scheme. Requires ThemePreferenceProvider.
 *
 * @see https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const { colorScheme } = useLimeTheme();
  const colorFromProps = props[colorScheme];

  if (colorFromProps) {
    return colorFromProps;
  }
  return Colors[colorScheme][colorName];
}

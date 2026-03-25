import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { LimePalette } from '@/constants/theme';

function Bar({ delay }: { delay: number }) {
  const h = useSharedValue(12);

  useEffect(() => {
    h.value = withRepeat(
      withSequence(
        withTiming(36, { duration: 420 + delay, easing: Easing.inOut(Easing.sin) }),
        withTiming(10, { duration: 420 + delay, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [delay, h]);

  const style = useAnimatedStyle(() => ({
    height: h.value,
  }));

  return <Animated.View style={[styles.bar, style]} />;
}

/** Lime green animated EQ bars — same motion on Listen & Home hero cards. */
export function AudioWaveBars() {
  return (
    <View style={styles.waveRow}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Bar key={i} delay={i * 40} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  waveRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 40,
    marginBottom: 4,
  },
  bar: {
    width: 5,
    borderRadius: 3,
    backgroundColor: LimePalette.lime,
  },
});

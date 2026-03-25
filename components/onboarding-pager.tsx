import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Extrapolation,
  FadeInDown,
  FadeInUp,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { COMPANY } from '@/constants/limecast';
import { Fonts } from '@/constants/theme';
import { setOnboardingDone } from '@/lib/storage';

/** Bundled photos — remote URLs were unreliable on some Android builds (black box). */
const PAGES: {
  key: string;
  title: string;
  body: string;
  image: ImageSourcePropType;
  icon: 'radio' | 'briefcase' | 'shield-checkmark';
  color: string;
}[] = [
  {
    key: '1',
    title: 'Signal with soul',
    body: 'LimeCast is your calm companion for professional radio — clarity, craft, and zero data harvesting.',
    image: require('../assets/images/onboarding-1.jpg'),
    icon: 'radio',
    /** Glamorous violet — pairs with the live-stage / spotlight photo on slide 1. */
    color: '#E879F9',
  },
  {
    key: '2',
    title: 'Order like a pro',
    body: 'Request production, studio, and consulting services with a refined flow — no clutter, no pricing noise.',
    image: require('../assets/images/onboarding-2.jpg'),
    icon: 'briefcase',
    color: '#38BDF8',
  },
  {
    key: '3',
    title: 'Yours forever',
    body: 'Everything lives on your device. Build a profile when you need PDF confirmations — we never harvest your data.',
    image: require('../assets/images/onboarding-3.jpg'),
    icon: 'shield-checkmark',
    color: '#F472B6',
  },
];

function FloatingShape({
  progress,
  index,
  color,
}: {
  progress: SharedValue<number>;
  index: number;
  color: string;
}) {
  const { width: w } = useWindowDimensions();
  const shapeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(progress.value, [index - 1, index, index + 1], [0, 0.22, 0], Extrapolation.CLAMP);
    const scale = interpolate(progress.value, [index - 1, index, index + 1], [0.5, 1, 0.5], Extrapolation.CLAMP);
    return { opacity, transform: [{ scale }] };
  });
  const blob = useMemo(
    () => ({
      width: w * 1.5,
      height: w * 1.5,
      borderRadius: w * 0.75,
      top: -w * 0.5,
      left: -w * 0.25,
    }),
    [w]
  );
  return <Animated.View style={[styles.floatingShape, blob, { backgroundColor: color }, shapeStyle]} />;
}

export function OnboardingPager() {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const progress = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();
  /** Explicit height so flex:1 children don’t collapse (fixes first slide image missing on Android). */
  const slideCardHeight = H * 0.62;
  const topPad = Math.max(H * 0.1, insets.top + 12);
  const slideOuterHeight = slideCardHeight + topPad;

  const slideStyles = useMemo(
    () =>
      StyleSheet.create({
        slide: {
          paddingHorizontal: W < 360 ? 16 : 24,
          height: slideOuterHeight,
          justifyContent: 'flex-start',
        },
        cardWrap: { height: slideCardHeight },
        card: {
          height: slideCardHeight,
          borderRadius: W < 380 ? 28 : 36,
          overflow: 'hidden',
          borderWidth: 1,
          elevation: 20,
          shadowOffset: { width: 0, height: 24 },
          shadowOpacity: 0.4,
          shadowRadius: 32,
          backgroundColor: '#111',
        },
      }),
    [W, slideCardHeight, slideOuterHeight]
  );

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    progress.value = e.nativeEvent.contentOffset.x / W;
  };

  const finish = async () => {
    await setOnboardingDone();
    router.replace('/(main)/(tabs)');
  };

  const next = () => {
    if (index < PAGES.length - 1) {
      const nextIndex = index + 1;
      listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setIndex(nextIndex);
      progress.value = withSpring(nextIndex);
    } else {
      void finish();
    }
  };

  const Dot = ({ i, color }: { i: number; color: string }) => {
    const style = useAnimatedStyle(() => {
      const w = interpolate(progress.value, [i - 1, i, i + 1], [8, 24, 8], Extrapolation.CLAMP);
      const o = interpolate(progress.value, [i - 1, i, i + 1], [0.3, 1, 0.3], Extrapolation.CLAMP);
      return { width: w, opacity: o, backgroundColor: color };
    });
    return <Animated.View style={[styles.dot, style]} />;
  };

  return (
    <Animated.View style={styles.root}>
      <LinearGradient colors={['#0C0F0E', '#111827', '#1A1C29']} style={StyleSheet.absoluteFill} />

      {/* Floating Shapes Background */}
      <View style={styles.shapeContainer} pointerEvents="none">
        {PAGES.map((page, i) => (
          <FloatingShape key={`shape-${page.key}`} progress={progress} index={i} color={page.color} />
        ))}
      </View>

      <FlatList
        ref={listRef}
        style={styles.list}
        data={PAGES}
        keyExtractor={(p) => p.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        getItemLayout={(_, i) => ({ length: W, offset: W * i, index: i })}
        onScrollToIndexFailed={({ index: failedIndex }) => {
          const offset = failedIndex * W;
          listRef.current?.scrollToOffset({ offset, animated: true });
        }}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / W);
          setIndex(i);
          progress.value = withSpring(i);
        }}
        renderItem={({ item, index: idx }) => (
          <View style={[slideStyles.slide, { width: W, paddingTop: topPad }]}>
            <Animated.View
              {...(idx === 0 ? {} : { entering: FadeInUp.delay(idx * 100).duration(800) })}
              style={slideStyles.cardWrap}>
              <View style={[slideStyles.card, { borderColor: item.color }]}>
                <Image
                  source={item.image}
                  style={styles.cardImg}
                  contentFit="cover"
                  transition={300}
                  cachePolicy="memory-disk"
                  priority={idx === 0 ? 'high' : 'normal'}
                  recyclingKey={item.key}
                />
                <LinearGradient
                  colors={['rgba(0,0,0,0.12)', 'rgba(0,0,0,0.05)', 'rgba(10,10,15,0.82)', '#050505']}
                  locations={[0, 0.28, 0.68, 1]}
                  style={StyleSheet.absoluteFill}
                />
                
                <View style={styles.iconCircle}>
                  <Ionicons name={item.icon} size={32} color={item.color} />
                </View>

                <View style={styles.cardText}>
                  <Text style={[styles.kicker, { fontFamily: Fonts.sansMedium, color: item.color }]}>
                    {COMPANY.appName}
                  </Text>
                  <Text
                    style={[
                      styles.title,
                      {
                        fontFamily: Fonts.displayBold,
                        fontSize: W < 360 ? 28 : W < 400 ? 32 : 36,
                        lineHeight: W < 360 ? 32 : W < 400 ? 36 : 40,
                      },
                    ]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[styles.body, { fontFamily: Fonts.sans, fontSize: W < 360 ? 15 : 16 }]}
                  >
                    {item.body}
                  </Text>
                </View>
              </View>
            </Animated.View>
          </View>
        )}
      />

      <Animated.View
        entering={FadeInDown.delay(500).duration(800)}
        style={[styles.bottom, { paddingBottom: Math.max(H * 0.06, insets.bottom + 16) }]}>
        <View style={styles.dots}>
          {PAGES.map((p, i) => (
            <Dot key={p.key} i={i} color={p.color} />
          ))}
        </View>

        <Pressable
          onPress={next}
          style={({ pressed }) => [
            styles.cta,
            {
              backgroundColor: PAGES[index].color,
              transform: [{ scale: pressed ? 0.96 : 1 }],
              shadowColor: PAGES[index].color,
            },
          ]}
          accessibilityRole="button">
          <Text style={[styles.ctaText, { fontFamily: Fonts.sansBold }]}>
            {index === PAGES.length - 1 ? 'Enter Studio' : 'Continue'}
          </Text>
          <Ionicons name={index === PAGES.length - 1 ? 'radio' : 'arrow-forward'} size={20} color="#0C0F0E" />
        </Pressable>

        <Pressable 
          onPress={() => void finish()} 
          style={styles.skip}
          hitSlop={20}>
          <Text style={[styles.skipText, { opacity: index === PAGES.length - 1 ? 0 : 1, fontFamily: Fonts.sansMedium }]}>Skip Intro</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0C0F0E' },
  shapeContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
  },
  floatingShape: {
    position: 'absolute',
  },
  list: { flex: 1, zIndex: 1 },
  cardImg: { ...StyleSheet.absoluteFillObject },
  iconCircle: {
    position: 'absolute',
    top: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  cardText: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 32,
    gap: 12,
  },
  kicker: { fontSize: 13, letterSpacing: 2.5, textTransform: 'uppercase' },
  title: { color: '#fff', letterSpacing: -0.6 },
  body: { color: 'rgba(255,255,255,0.85)', lineHeight: 24 },
  
  bottom: {
    paddingHorizontal: 32,
    paddingTop: 16,
    gap: 24,
    zIndex: 2,
    backgroundColor: 'transparent',
  },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 10, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  cta: {
    borderRadius: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 10,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  ctaText: { color: '#0C0F0E', fontSize: 17, letterSpacing: 0.2 },
  skip: { alignSelf: 'center', paddingVertical: 10 },
  skipText: { color: 'rgba(255,255,255,0.6)', fontSize: 15 },
});

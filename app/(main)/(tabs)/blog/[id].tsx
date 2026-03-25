import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { BLOG_POSTS } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

export default function BlogPostScreen() {
  const params = useLocalSearchParams<{ id: string | string[] }>();
  const rawId = params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const { colors } = useLimeTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const heroHeight = Math.min(380, Math.max(220, width * 0.72));
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <View
        style={[
          styles.root,
          {
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: insets.top + 24,
            paddingBottom: insets.bottom + 24,
            paddingHorizontal: 24,
          },
        ]}>
        <Text style={{ color: colors.text, fontFamily: Fonts.sans }}>Post not found.</Text>
        <Pressable onPress={() => router.back()} style={{ marginTop: 12 }}>
          <Text style={{ color: colors.tint, fontFamily: Fonts.sansMedium }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} bounces={false}>
        <View style={[styles.heroWrap, { width, height: heroHeight }]}>
          <Image source={post.image} style={styles.heroImg} contentFit="cover" />
          <LinearGradient
            colors={['rgba(0,0,0,0.4)', 'transparent', colors.background]}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />
          <Pressable
            onPress={() => router.back()}
            style={[styles.backBtn, { backgroundColor: 'rgba(0,0,0,0.3)', top: insets.top + 12, left: 12 + insets.left }]}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
        </View>

        <Animated.View entering={FadeInDown.duration(600).springify()} style={styles.contentWrap}>
          <Text style={[styles.date, { color: colors.tint, fontFamily: Fonts.sansMedium }]}>{post.date}</Text>
          <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.displayBold }]}>{post.title}</Text>
          <View style={[styles.separator, { backgroundColor: colors.border }]} />

          {post.body.split('\n\n').map((para, i) => (
            <Text key={i} style={[styles.para, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
              {para}
            </Text>
          ))}

          <View style={[styles.footer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.footerIcon, { backgroundColor: LimePalette.lime }]}>
              <Ionicons name="leaf" size={24} color={LimePalette.forest} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.footerTitle, { color: colors.text, fontFamily: Fonts.sansBold }]}>RADIOLIME LTD</Text>
              <Text style={[styles.footerSub, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
                Broadcasting thoughts and studio notes.
              </Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 60 },
  heroWrap: { position: 'relative' },
  heroImg: { ...StyleSheet.absoluteFillObject },
  backBtn: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentWrap: { paddingHorizontal: 24, marginTop: -40 },
  date: { fontSize: 13, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 12 },
  title: { fontSize: 34, lineHeight: 40, letterSpacing: -0.8 },
  separator: { width: 60, height: 4, borderRadius: 2, marginVertical: 24 },
  para: { fontSize: 17, lineHeight: 28, marginBottom: 20 },
  footer: {
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
  },
  footerIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  footerTitle: { fontSize: 16, marginBottom: 4 },
  footerSub: { fontSize: 14, lineHeight: 20 },
});

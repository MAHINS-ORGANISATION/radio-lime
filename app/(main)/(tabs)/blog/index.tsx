import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { BLOG_POSTS } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

export default function BlogIndexScreen() {
  const { colors } = useLimeTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Field Notes" subtitle="Notes from the booth" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {BLOG_POSTS.map((p, idx) => (
          <Animated.View key={p.id} entering={FadeInUp.delay(idx * 100).duration(600).springify()}>
            <Pressable
              onPress={() => router.push(`/(main)/(tabs)/blog/${p.id}`)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                  shadowColor: colors.cardShadow,
                },
              ]}>
              <Image source={p.image} style={styles.cardImg} contentFit="cover" />
              <View style={styles.cardBody}>
                <Text style={[styles.date, { color: colors.tint, fontFamily: Fonts.sansMedium }]}>{p.date}</Text>
                <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.displayBold }]}>{p.title}</Text>
                <Text style={[styles.excerpt, { color: colors.textSecondary, fontFamily: Fonts.sans }]} numberOfLines={2}>
                  {p.excerpt}
                </Text>
                <View style={styles.readRow}>
                  <Text style={[styles.read, { color: LimePalette.limeDeep, fontFamily: Fonts.sansBold }]}>Read Article</Text>
                  <Text style={{ color: LimePalette.limeDeep }}>→</Text>
                </View>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 16 },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 4,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
  cardImg: { width: '100%', height: 180 },
  cardBody: { padding: 20, gap: 8 },
  date: { fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 2 },
  title: { fontSize: 24, letterSpacing: -0.4, lineHeight: 28 },
  excerpt: { fontSize: 15, lineHeight: 22, marginTop: 4 },
  readRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  read: { fontSize: 15 },
});

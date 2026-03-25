import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { HUMAN_EMOJIS } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useProfile } from '@/contexts/profile-context';
import { useLimeTheme } from '@/contexts/theme-preference';

export default function ProfileScreen() {
  const { colors } = useLimeTheme();
  const { profile, hasProfile, upsertProfile, removeProfile } = useProfile();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [emoji, setEmoji] = useState<string>('🧑');

  useEffect(() => {
    if (profile) {
      setName(profile.displayName);
      setEmail(profile.email);
      setPhone(profile.phone);
      setOrganization(profile.organization);
      setEmoji(profile.emoji || '🧑');
    }
  }, [profile]);

  const save = async () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Add at least a display name so we can address you in documents.');
      return;
    }
    await upsertProfile({
      displayName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      emoji: emoji || '🧑',
    });
    Alert.alert('Saved', 'Your profile is stored only on this device.');
  };

  const destroy = () => {
    Alert.alert('Delete profile?', 'This removes your local profile from LimeCast.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => void removeProfile().then(() => {
          setName('');
          setEmail('');
          setPhone('');
          setOrganization('');
          setEmoji('🧑');
        }),
      },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Profile" subtitle="Local only" showReturn />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.avatarCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={styles.bigEmoji}>{emoji}</Text>
          <Text style={[styles.avatarHint, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
            Pick a human emoji — no photo permissions required.
          </Text>
          <View style={styles.emojiRow}>
            {HUMAN_EMOJIS.map((e) => (
              <Pressable
                key={e}
                onPress={() => setEmoji(e)}
                style={[
                  styles.emojiChip,
                  {
                    borderColor: emoji === e ? LimePalette.limeDeep : colors.border,
                    backgroundColor: emoji === e ? colors.surfaceElevated : 'transparent',
                  },
                ]}>
                <Text style={styles.emojiChipText}>{e}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Field label="Display name" colors={colors} required>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="How should we greet you?"
            placeholderTextColor={colors.icon}
            style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </Field>
        <Field label="Email" colors={colors}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@studio.fm"
            placeholderTextColor={colors.icon}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </Field>
        <Field label="Phone" colors={colors}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="+44 ..."
            placeholderTextColor={colors.icon}
            keyboardType="phone-pad"
            style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </Field>
        <Field label="Organization" colors={colors}>
          <TextInput
            value={organization}
            onChangeText={setOrganization}
            placeholder="Station or production house"
            placeholderTextColor={colors.icon}
            style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </Field>

        <Pressable onPress={() => void save()} style={[styles.primary, { backgroundColor: LimePalette.lime }]}>
          <Ionicons name="save-outline" size={20} color="#0C0F0E" />
          <Text style={[styles.primaryText, { fontFamily: Fonts.sansBold }]}>
            {hasProfile ? 'Update profile' : 'Create profile'}
          </Text>
        </Pressable>

        {hasProfile ? (
          <Pressable onPress={destroy} style={styles.danger}>
            <Text style={[styles.dangerText, { fontFamily: Fonts.sansMedium }]}>Delete profile</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
}

function Field({
  label,
  required,
  children,
  colors,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  colors: { textSecondary: string };
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.label, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>
        {label}
        {required ? ' *' : ''}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 48, gap: 16 },
  avatarCard: {
    borderRadius: 22,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    gap: 12,
  },
  bigEmoji: { fontSize: 64, lineHeight: 72 },
  avatarHint: { textAlign: 'center', fontSize: 14, lineHeight: 20 },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  emojiChip: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiChipText: { fontSize: 24 },
  label: { fontSize: 12, letterSpacing: 0.6, textTransform: 'uppercase' },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: Fonts.sans,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 8,
  },
  primaryText: { fontSize: 16, color: '#0C0F0E' },
  danger: { alignItems: 'center', paddingVertical: 14 },
  dangerText: { color: '#DC2626', fontSize: 15 },
});

import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import { COLORS, FONTS } from '../../constants/theme';
import { STUDENT } from '../../constants/student';

const START_DATA = { ...STUDENT, notifications: true };

export default function ProfileScreen() {
  const [saved, setSaved] = useState(START_DATA);
  const [form, setForm] = useState(START_DATA);

  const update = (key, value) => setForm({ ...form, [key]: value });

  const onCancel = () => setForm(saved);

  const onConfirm = () => {
    setSaved(form);
    Alert.alert('Збережено', 'Дані профілю оновлено.');
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.banner}>
        <View style={styles.actions}>
          <Pressable onPress={onCancel} style={styles.actionBtn}>
            <Ionicons name="close" size={16} color={COLORS.card} />
          </Pressable>
          <Pressable onPress={onConfirm} style={styles.actionBtn}>
            <Ionicons name="checkmark" size={16} color={COLORS.card} />
          </Pressable>
        </View>
      </View>

      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={64} color="#5A6270" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>ПІБ</Text>
        <TextInput
          style={styles.input}
          value={form.fullName}
          onChangeText={(text) => update('fullName', text)}
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>КОНТАКТИ</Text>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, styles.field]}
            value={form.email}
            onChangeText={(text) => update('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.label}>Група</Text>
          <TextInput
            style={styles.input}
            value={form.group}
            onChangeText={(text) => update('group', text)}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>НАЛАШТУВАННЯ</Text>
          <View style={styles.switchRow}>
            <Ionicons name="notifications-outline" size={20} color={COLORS.textMuted} />
            <Text style={styles.switchLabel}>Сповіщення</Text>
            <Switch
              value={form.notifications}
              onValueChange={(value) => update('notifications', value)}
              trackColor={{ false: COLORS.border, true: '#9DB5E0' }}
              thumbColor={form.notifications ? COLORS.primary : '#F4F4F4'}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 24,
  },
  banner: {
    height: 90,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  actionBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrap: {
    alignItems: 'center',
    marginTop: -45,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E9ECF2',
    borderWidth: 3,
    borderColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 3,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  label: {
    fontSize: 11,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 6,
  },
  input: {
    height: 40,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.text,
  },
  field: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: {
    fontSize: 11,
    fontFamily: FONTS.bold,
    letterSpacing: 0.5,
    color: COLORS.textMuted,
    marginBottom: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontFamily: FONTS.semibold,
    color: COLORS.text,
  },
});

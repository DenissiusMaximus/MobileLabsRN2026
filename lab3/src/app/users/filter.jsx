import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import ChipGroup from '@/components/ChipGroup';
import { COLORS } from '@/constants/theme';
import { emptyUserFilter, useApp } from '@/context/AppContext';
import { USER_ROLES, USER_STATUSES } from '@/data/mockData';

export default function UsersFilterSheet() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { userFilter, setUserFilter } = useApp();
  const [draft, setDraft] = useState(userFilter);

  const apply = () => {
    setUserFilter(draft);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Фільтр користувачів</Text>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Пошук за іменем або поштою</Text>
        <TextInput
          style={styles.input}
          value={draft.query}
          onChangeText={(query) => setDraft({ ...draft, query })}
          placeholder="Ім'я або e-mail"
          placeholderTextColor={COLORS.muted}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Роль</Text>
        <ChipGroup
          options={['Усі', ...USER_ROLES]}
          value={draft.role}
          onChange={(role) => setDraft({ ...draft, role })}
        />

        <Text style={styles.label}>Статус</Text>
        <ChipGroup
          options={['Усі', ...USER_STATUSES]}
          value={draft.status}
          onChange={(status) => setDraft({ ...draft, status })}
        />
      </ScrollView>

      <View style={[styles.actions, { paddingBottom: insets.bottom + 12 }]}>
        <Button title="Скинути" variant="secondary" style={{ flex: 1 }} onPress={() => setDraft(emptyUserFilter)} />
        <Button title="Застосувати" style={{ flex: 1 }} onPress={apply} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  title: { fontSize: 20, fontWeight: '700', color: COLORS.text, padding: 20, paddingBottom: 4 },
  content: { padding: 20, gap: 12 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginTop: 4 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  actions: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingTop: 12 },
});

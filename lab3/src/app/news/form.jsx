import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import ChipGroup from '@/components/ChipGroup';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CATEGORIES, NEWS_STATUSES } from '@/data/mockData';

function Field({ label, children }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

export default function NewsFormModal() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { news, addNews, updateNews } = useApp();

  const existing = news.find((n) => String(n.id) === id);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [category, setCategory] = useState(existing?.category ?? '');
  const [status, setStatus] = useState(existing?.status ?? 'Чернетка');
  const [imageUrl, setImageUrl] = useState(existing?.imageUrl ?? '');
  const [text, setText] = useState(existing?.text ?? '');

  const onSave = () => {
    let error = '';
    if (title.trim().length < 3) error = 'Заголовок має містити щонайменше 3 символи';
    else if (!category) error = 'Оберіть категорію новини';
    else if (!/^https?:\/\/\S+\.\S+$/.test(imageUrl.trim())) error = 'Вкажіть коректне посилання на зображення';
    else if (text.trim().length < 10) error = 'Текст новини має містити щонайменше 10 символів';

    if (error) {
      Alert.alert('Перевірте дані', error);
      return;
    }

    const values = { title: title.trim(), category, status, imageUrl: imageUrl.trim(), text: text.trim() };
    if (existing) updateNews(existing.id, values);
    else addNews(values);
    router.back();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: existing ? 'Редагування новини' : 'Нова новина' }} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled">
        <Field label="Заголовок">
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Введіть заголовок"
            placeholderTextColor={COLORS.muted}
          />
        </Field>

        <Field label="Категорія">
          <ChipGroup options={CATEGORIES} value={category} onChange={setCategory} />
        </Field>

        <Field label="Статус">
          <ChipGroup options={NEWS_STATUSES} value={status} onChange={setStatus} />
        </Field>

        <Field label="Посилання на зображення (URL)">
          <TextInput
            style={styles.input}
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor={COLORS.muted}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
          />
        </Field>

        <Field label="Текст новини">
          <TextInput
            style={[styles.input, styles.textarea]}
            value={text}
            onChangeText={setText}
            placeholder="Введіть текст новини"
            placeholderTextColor={COLORS.muted}
            multiline
            textAlignVertical="top"
          />
        </Field>

        <View style={styles.actions}>
          <Button title="Скасувати" variant="secondary" style={{ flex: 1 }} onPress={() => router.back()} />
          <Button title={existing ? 'Зберегти' : 'Створити'} style={{ flex: 1 }} onPress={onSave} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.text },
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
  textarea: { minHeight: 140 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 8 },
});

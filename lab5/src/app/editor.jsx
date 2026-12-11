import { Ionicons } from '@expo/vector-icons';
import { File, Paths } from 'expo-file-system';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../constants/colors';

export default function EditorScreen() {
  const { path } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [file] = useState(() => new File(Paths.document, path));
  const [text, setText] = useState('');
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    file
      .text()
      .then((content) => {
        setText(content);
        setDraft(content);
      })
      .catch((e) => Alert.alert('Не вдалося прочитати файл', e.message))
      .finally(() => setLoading(false));
  }, [file]);

  const cancelEdit = () => {
    setDraft(text);
    setEditing(false);
  };

  const save = async () => {
    try {
      await file.write(draft);
      setText(draft);
      setEditing(false);
    } catch (e) {
      Alert.alert('Не вдалося зберегти', e.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <Stack.Screen
        options={{
          title: file.name,
          headerRight: () => (
            <Pressable
              onPress={() =>
                router.push({ pathname: '/info', params: { path, isDirectory: '0' } })
              }
            >
              <Ionicons name="information-circle-outline" size={26} color="#fff" />
            </Pressable>
          ),
        }}
      />
      {editing ? (
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          multiline
          autoFocus
          textAlignVertical="top"
          placeholder="Введіть текст..."
        />
      ) : (
        <ScrollView contentContainerStyle={styles.viewContent}>
          {loading ? (
            <Text style={styles.placeholder}>Завантаження...</Text>
          ) : text === '' ? (
            <Text style={styles.placeholder}>Файл порожній</Text>
          ) : (
            <Text style={styles.text} selectable>
              {text}
            </Text>
          )}
        </ScrollView>
      )}
      <View style={[styles.bar, { paddingBottom: insets.bottom + 10 }]}>
        {editing ? (
          <>
            <Pressable style={[styles.button, styles.secondary]} onPress={cancelEdit}>
              <Text style={styles.secondaryText}>Скасувати</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.primary]} onPress={save}>
              <Ionicons name="save-outline" size={20} color="#fff" />
              <Text style={styles.primaryText}>Зберегти</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            style={[styles.button, styles.primary]}
            onPress={() => setEditing(true)}
            disabled={loading}
          >
            <Ionicons name="create-outline" size={20} color="#fff" />
            <Text style={styles.primaryText}>Редагувати</Text>
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  viewContent: { padding: 16 },
  text: { fontSize: 16, lineHeight: 24, color: colors.text },
  placeholder: { color: colors.muted, fontSize: 16, fontStyle: 'italic' },
  input: {
    flex: 1,
    margin: 12,
    padding: 12,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: 10,
    paddingHorizontal: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    paddingVertical: 12,
    marginHorizontal: 6,
  },
  primary: { backgroundColor: colors.primary },
  primaryText: { color: '#fff', fontWeight: '700', marginLeft: 8, fontSize: 15 },
  secondary: { backgroundColor: colors.border },
  secondaryText: { color: colors.text, fontWeight: '700', fontSize: 15 },
});

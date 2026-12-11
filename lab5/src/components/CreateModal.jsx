import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { colors } from '../constants/colors';

export default function CreateModal({ isFile, onCancel, onCreate }) {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleCreate = async () => {
    try {
      await onCreate(name, content);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.card}>
          <Text style={styles.title}>{isFile ? 'Новий текстовий файл' : 'Нова папка'}</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            placeholder={isFile ? "Ім'я файлу (без .txt)" : 'Назва папки'}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
          />
          {isFile && (
            <TextInput
              style={[styles.input, styles.multiline]}
              value={content}
              onChangeText={setContent}
              placeholder="Початковий вміст"
              multiline
              textAlignVertical="top"
            />
          )}
          {error !== '' && <Text style={styles.error}>{error}</Text>}
          <View style={styles.buttons}>
            <Pressable style={[styles.button, styles.cancel]} onPress={onCancel}>
              <Text style={styles.cancelText}>Скасувати</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.confirm]} onPress={handleCreate}>
              <Text style={styles.confirmText}>Створити</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    marginBottom: 10,
  },
  multiline: { minHeight: 110 },
  error: { color: colors.danger, marginBottom: 8 },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 },
  button: { borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10, marginLeft: 8 },
  cancel: { backgroundColor: colors.border },
  cancelText: { color: colors.text, fontWeight: '600' },
  confirm: { backgroundColor: colors.primary },
  confirmText: { color: '#fff', fontWeight: '600' },
});

import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { ADMIN } from '@/data/mockData';

export default function LoginScreen() {
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = () => {
    if (!email.trim() || !password) {
      setError('Введіть пошту та пароль');
    } else if (!signIn(email, password)) {
      setError('Невірна пошта або пароль');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.logo}>
            <Ionicons name="newspaper-outline" size={44} color={COLORS.card} />
          </View>
          <Text style={styles.title}>Адмін-панель новинного порталу</Text>
          <Text style={styles.subtitle}>Увійдіть, щоб керувати новинами, користувачами та журналом</Text>

          <TextInput
            style={styles.input}
            placeholder="Електронна пошта"
            placeholderTextColor={COLORS.muted}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoCorrect={false}
          />
          <TextInput
            style={styles.input}
            placeholder="Пароль"
            placeholderTextColor={COLORS.muted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onSubmitEditing={onSubmit}
          />
          {error !== '' && <Text style={styles.error}>{error}</Text>}

          <Button title="Увійти" onPress={onSubmit} style={{ marginTop: 8 }} />

          <Text style={styles.hint}>
            Демо-доступ: {ADMIN.email} / {ADMIN.password}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 12 },
  logo: {
    alignSelf: 'center',
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  subtitle: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 12 },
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
  error: { color: COLORS.danger, fontSize: 14 },
  hint: { color: COLORS.muted, fontSize: 12, textAlign: 'center', marginTop: 12 },
});

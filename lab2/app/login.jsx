import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Redirect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { STUDENT } from '../constants/student';
import { COLORS } from '../constants/theme';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const { isAuthenticated, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Redirect href="/" />;
  }

  const onSubmit = () => {
    if (!emailRegex.test(email.trim())) {
      setError('Введіть коректну електронну адресу');
      return;
    }
    if (password.length < 4) {
      setError('Пароль має містити щонайменше 4 символи');
      return;
    }
    setError('');
    login(email.trim());
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.form}>
          <Ionicons name="newspaper-outline" size={56} color={COLORS.primary} style={styles.icon} />
          <Text style={styles.title}>Вхід</Text>
          <Text style={styles.subtitle}>Лабораторна робота №2</Text>

          <TextInput
            style={styles.input}
            placeholder="Електронна пошта"
            placeholderTextColor={COLORS.textMuted}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Пароль"
            placeholderTextColor={COLORS.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onSubmitEditing={onSubmit}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={onSubmit}
          >
            <Text style={styles.buttonText}>Увійти</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerName}>{STUDENT.fullName}</Text>
          <Text style={styles.footerGroup}>Група {STUDENT.group}</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
  form: { flex: 1, justifyContent: 'center' },
  icon: { alignSelf: 'center', marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', color: COLORS.text },
  subtitle: { marginBottom: 24, fontSize: 14, textAlign: 'center', color: COLORS.textMuted },
  input: {
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  error: { marginBottom: 12, color: COLORS.danger, fontSize: 14 },
  button: {
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },
  buttonPressed: { backgroundColor: COLORS.primaryDark },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  footer: { alignItems: 'center' },
  footerName: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  footerGroup: { fontSize: 13, color: COLORS.textMuted },
});

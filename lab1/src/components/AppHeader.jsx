import { Ionicons } from '@expo/vector-icons';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, FONTS } from '../constants/theme';
import { STUDENT } from '../constants/student';

export default function AppHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <Image source={require('../../assets/images/ztu-logo.png')} style={styles.logo} />
      <View style={styles.titleBox}>
        <Text style={styles.title}>Лабораторна робота 1</Text>
        <Text style={styles.subtitle}>
          {STUDENT.short}, {STUDENT.group}
        </Text>
      </View>
      <Pressable
        onPress={() => Alert.alert('Налаштування', 'Екран налаштувань буде в наступних роботах.')}
        style={({ pressed }) => [styles.gear, pressed && styles.gearPressed]}
      >
        <Ionicons name="settings-sharp" size={20} color={COLORS.card} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  logo: {
    width: 40,
    height: 40,
  },
  titleBox: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 11,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  gear: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#9AA3B2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearPressed: {
    opacity: 0.7,
  },
});

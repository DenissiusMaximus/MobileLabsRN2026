import { Pressable, StyleSheet, Text } from 'react-native';

import { COLORS } from '@/constants/theme';

export default function Button({ title, onPress, variant = 'primary', style }) {
  return (
    <Pressable onPress={onPress} style={[styles.button, styles[variant], style]}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: COLORS.primary },
  secondary: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  danger: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.danger },
  text: { fontSize: 16, fontWeight: '600' },
  primaryText: { color: COLORS.card },
  secondaryText: { color: COLORS.text },
  dangerText: { color: COLORS.danger },
});

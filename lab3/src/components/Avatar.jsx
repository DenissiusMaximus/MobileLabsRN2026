import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';

export default function Avatar({ name, size = 44, background = COLORS.primary, color = COLORS.card }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: background }]}>
      <Text style={{ fontSize: size * 0.38, fontWeight: '700', color }}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
});

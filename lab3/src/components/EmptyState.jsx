import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';

export default function EmptyState({ text }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', padding: 40 },
  text: { color: COLORS.muted, fontSize: 15, textAlign: 'center' },
});

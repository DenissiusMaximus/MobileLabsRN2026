import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { formatBytes } from '../utils/format';

export default function StorageStats({ total, free }) {
  const used = total - free;
  const percent = total > 0 ? Math.round((used / total) * 100) : 0;

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{"Пам'ять пристрою"}</Text>
      <View style={styles.row}>
        <View style={styles.stat}>
          <Text style={styles.value}>{formatBytes(total)}</Text>
          <Text style={styles.label}>Загалом</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[styles.value, { color: colors.success }]}>{formatBytes(free)}</Text>
          <Text style={styles.label}>Вільно</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[styles.value, { color: colors.danger }]}>{formatBytes(used)}</Text>
          <Text style={styles.label}>Зайнято</Text>
        </View>
      </View>
      <View style={styles.bar}>
        <View style={[styles.barFill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.percent}>Використано {percent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    margin: 12,
    marginBottom: 6,
    elevation: 2,
  },
  heading: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 10 },
  row: { flexDirection: 'row' },
  stat: { flex: 1, alignItems: 'center' },
  value: { fontSize: 17, fontWeight: '700', color: colors.text },
  label: { fontSize: 12, color: colors.muted, marginTop: 2 },
  bar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginTop: 12,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.primary },
  percent: { fontSize: 12, color: colors.muted, marginTop: 6, textAlign: 'right' },
});

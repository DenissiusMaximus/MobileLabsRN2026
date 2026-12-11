import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

export default function TaskItem({ task, current, done }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.description}>{task.description}</Text>
      <View style={styles.row}>
        <Text style={[styles.status, { color: done ? COLORS.success : COLORS.muted }]}>
          {done ? 'Виконано' : 'В процесі'}
        </Text>
        <Text style={styles.counter}>
          {current} / {task.target}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    gap: 4,
    borderRadius: 10,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { color: COLORS.text, fontSize: 16, fontWeight: '600' },
  description: { color: COLORS.muted, fontSize: 13 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  status: { fontSize: 14, fontWeight: '600' },
  counter: { color: COLORS.muted, fontSize: 14 },
});

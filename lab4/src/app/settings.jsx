import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TASKS } from '../constants/game';
import { COLORS } from '../constants/theme';
import { useGame } from '../context/GameContext';

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const { resetProgress, completedCount } = useGame();

  const confirmReset = () => {
    Alert.alert('Скинути прогрес?', 'Очки та всі завдання буде обнулено.', [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Скинути', style: 'destructive', onPress: resetProgress },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Row label="Виконано завдань" value={`${completedCount} з ${TASKS.length}`} />
      </View>

      <Pressable style={styles.resetButton} onPress={confirmReset}>
        <Text style={styles.resetText}>Скинути прогрес</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, gap: 12 },
  card: {
    padding: 14,
    gap: 10,
    borderRadius: 10,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  label: { color: COLORS.text, fontSize: 15 },
  value: { color: COLORS.muted, fontSize: 15, flexShrink: 1, textAlign: 'right' },
  resetButton: { padding: 14, borderRadius: 10, backgroundColor: COLORS.danger, alignItems: 'center' },
  resetText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
});

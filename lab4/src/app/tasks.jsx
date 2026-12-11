import { FlatList, StyleSheet, Text } from 'react-native';
import TaskItem from '../components/TaskItem';
import { getProgress, TASKS } from '../constants/game';
import { COLORS } from '../constants/theme';
import { useGame } from '../context/GameContext';

export default function TasksScreen() {
  const { stats, score, completedCount } = useGame();

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={TASKS}
      keyExtractor={(task) => task.id}
      ListHeaderComponent={
        <Text style={styles.title}>
          Виконано {completedCount} з {TASKS.length}
        </Text>
      }
      renderItem={({ item }) => <TaskItem task={item} {...getProgress(item, stats, score)} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, gap: 10 },
  title: { color: COLORS.text, fontSize: 18, fontWeight: '600' },
});

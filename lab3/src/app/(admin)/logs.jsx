import { StyleSheet, Text, View, VirtualizedList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import EmptyState from '@/components/EmptyState';
import LogListItem, { LOG_ITEM_HEIGHT } from '@/components/LogListItem';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function LogsScreen() {
  const insets = useSafeAreaInsets();
  const { logs } = useApp();

  return (
    <View style={styles.container}>
      <Text style={styles.count}>Записів у журналі: {logs.length}</Text>
      <VirtualizedList
        data={logs}
        getItem={(data, index) => data[index]}
        getItemCount={(data) => data.length}
        getItemLayout={(_, index) => ({ length: LOG_ITEM_HEIGHT, offset: LOG_ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <LogListItem item={item} />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        ListEmptyComponent={<EmptyState text="Журнал порожній" />}
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  count: { color: COLORS.muted, fontSize: 14, paddingHorizontal: 16, paddingVertical: 10 },
});

import { useRouter } from 'expo-router';
import { StyleSheet, View, VirtualizedList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import EmptyState from '@/components/EmptyState';
import ListToolbar from '@/components/ListToolbar';
import UserListItem, { USER_ITEM_HEIGHT } from '@/components/UserListItem';
import { emptyUserFilter, useApp } from '@/context/AppContext';

export default function UsersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { users, userFilter, setUserFilter } = useApp();

  const query = userFilter.query.trim().toLowerCase();
  const filtered = users.filter(
    (u) =>
      (u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)) &&
      (userFilter.role === 'Усі' || u.role === userFilter.role) &&
      (userFilter.status === 'Усі' || u.status === userFilter.status),
  );
  const isFiltered = query !== '' || userFilter.role !== 'Усі' || userFilter.status !== 'Усі';

  return (
    <View style={styles.container}>
      <ListToolbar
        count={filtered.length}
        total={users.length}
        active={isFiltered}
        onOpenFilter={() => router.push('/users/filter')}
        onReset={() => setUserFilter(emptyUserFilter)}
      />
      <VirtualizedList
        data={filtered}
        getItem={(data, index) => data[index]}
        getItemCount={(data) => data.length}
        getItemLayout={(_, index) => ({ length: USER_ITEM_HEIGHT, offset: USER_ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <UserListItem item={item} />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        ListEmptyComponent={<EmptyState text="Користувачів за вказаними умовами не знайдено" />}
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

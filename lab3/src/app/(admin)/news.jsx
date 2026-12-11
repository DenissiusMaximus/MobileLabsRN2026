import { useRouter } from 'expo-router';
import { StyleSheet, View, VirtualizedList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import EmptyState from '@/components/EmptyState';
import ListToolbar from '@/components/ListToolbar';
import NewsListItem, { NEWS_ITEM_HEIGHT } from '@/components/NewsListItem';
import { emptyNewsFilter, useApp } from '@/context/AppContext';

export default function NewsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { news, newsFilter, setNewsFilter } = useApp();

  const query = newsFilter.query.trim().toLowerCase();
  const filtered = news.filter(
    (n) =>
      n.title.toLowerCase().includes(query) &&
      (newsFilter.category === 'Усі' || n.category === newsFilter.category) &&
      (newsFilter.status === 'Усі' || n.status === newsFilter.status),
  );
  const isFiltered = query !== '' || newsFilter.category !== 'Усі' || newsFilter.status !== 'Усі';

  return (
    <View style={styles.container}>
      <ListToolbar
        count={filtered.length}
        total={news.length}
        active={isFiltered}
        onOpenFilter={() => router.push('/news/filter')}
        onReset={() => setNewsFilter(emptyNewsFilter)}
      />
      <VirtualizedList
        data={filtered}
        getItem={(data, index) => data[index]}
        getItemCount={(data) => data.length}
        getItemLayout={(_, index) => ({ length: NEWS_ITEM_HEIGHT, offset: NEWS_ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <NewsListItem item={item} />}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        ListEmptyComponent={<EmptyState text="Новин за вказаними умовами не знайдено" />}
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

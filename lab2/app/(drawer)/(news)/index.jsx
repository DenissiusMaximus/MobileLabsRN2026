import { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NewsCard from '../../../components/NewsCard';
import { COLORS } from '../../../constants/theme';
import { MAX_NEWS, getNews } from '../../../data/news';

const ITEM_HEIGHT = 132;

export default function NewsFeedScreen() {
  const [news, setNews] = useState(getNews(1, 110));
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const freshId = useRef(0);

  const lastId = news[news.length - 1].id;
  const hasMore = lastId < MAX_NEWS;

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      const fresh = getNews(freshId.current - 2, 3);
      freshId.current -= 3;
      setNews([...fresh, ...news]);
      setRefreshing(false);
    }, 800);
  };

  const onEndReached = () => {
    if (loadingMore || refreshing || !hasMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      const count = Math.min(20, MAX_NEWS - lastId);
      setNews([...news, ...getNews(lastId + 1, count)]);
      setLoadingMore(false);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <FlatList
        data={news}
        renderItem={({ item }) => <NewsCard item={item} />}
        keyExtractor={(item) => String(item.id)}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: 16 + ITEM_HEIGHT * index,
          index,
        })}
        contentContainerStyle={styles.content}
        refreshing={refreshing}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator style={styles.footer} color={COLORS.primary} />
          ) : !hasMore ? (
            <Text style={[styles.footer, styles.footerText]}>Більше новин немає</Text>
          ) : null
        }
        initialNumToRender={12}
        windowSize={9}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  footer: { paddingVertical: 16, textAlign: 'center' },
  footerText: { color: COLORS.textMuted, fontSize: 13 },
});

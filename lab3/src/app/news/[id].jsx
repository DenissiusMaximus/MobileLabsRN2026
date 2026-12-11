import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import StatusBadge from '@/components/StatusBadge';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { formatDateTime } from '@/utils/format';

export default function NewsDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { news, deleteNews } = useApp();

  const item = news.find((n) => String(n.id) === id);

  if (!item) {
    return <EmptyState text="Новину не знайдено" />;
  }

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.body}>
        <StatusBadge status={item.status} />
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>
          {item.category} · {formatDateTime(item.createdAt)}
        </Text>
        <Text style={styles.text}>{item.text}</Text>

        <View style={styles.actions}>
          <Button
            title="Редагувати"
            style={{ flex: 1 }}
            onPress={() => router.push({ pathname: '/news/form', params: { id: item.id } })}
          />
          <Button
            title="Видалити"
            variant="danger"
            style={{ flex: 1 }}
            onPress={() => deleteNews(item, () => router.back())}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', aspectRatio: 16 / 9, backgroundColor: COLORS.border },
  body: { padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  meta: { fontSize: 13, color: COLORS.muted },
  text: { fontSize: 16, lineHeight: 24, color: COLORS.text, marginTop: 6 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
});

import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import StatusBadge from '@/components/StatusBadge';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/utils/format';

export const NEWS_ITEM_HEIGHT = 112;

export default function NewsListItem({ item }) {
  const router = useRouter();
  const { deleteNews } = useApp();

  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={() => router.push({ pathname: '/news/[id]', params: { id: item.id } })}
        style={styles.card}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} contentFit="cover" />
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {item.category} · {formatDate(item.createdAt)}
          </Text>
          <StatusBadge status={item.status} />
        </View>
        <View style={styles.actions}>
          <Pressable
            onPress={() => router.push({ pathname: '/news/form', params: { id: item.id } })}
            hitSlop={8}>
            <Ionicons name="create-outline" size={22} color={COLORS.primary} />
          </Pressable>
          <Pressable onPress={() => deleteNews(item)} hitSlop={8}>
            <Ionicons name="trash-outline" size={22} color={COLORS.danger} />
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { height: NEWS_ITEM_HEIGHT, paddingHorizontal: 16, paddingBottom: 10 },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 8,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: { width: 78, height: 78, borderRadius: 8, backgroundColor: COLORS.border },
  body: { flex: 1, gap: 4 },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.muted },
  actions: { justifyContent: 'space-between', alignSelf: 'stretch', paddingVertical: 4, gap: 8 },
});

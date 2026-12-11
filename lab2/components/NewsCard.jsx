import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { formatDate } from '../data/news';

function NewsCard({ item }) {
  const router = useRouter();

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push({ pathname: '/[id]', params: { id: item.id } })}
    >
      <View style={styles.row}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>{formatDate(item.date)}</Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.row}>
        <Text style={styles.summary} numberOfLines={1}>
          {item.summary}
        </Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
      </View>
    </Pressable>
  );
}

export default memo(NewsCard);

const styles = StyleSheet.create({
  card: {
    height: 120,
    marginBottom: 12,
    padding: 14,
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: { opacity: 0.7 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  category: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  date: { fontSize: 12, color: COLORS.textMuted },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  summary: { flex: 1, marginRight: 8, fontSize: 13, color: COLORS.textMuted },
});

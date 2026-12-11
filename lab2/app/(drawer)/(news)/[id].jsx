import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../../constants/theme';
import { formatDate, getNewsItem } from '../../../data/news';

export default function NewsDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const item = isNaN(id) ? null : getNewsItem(Number(id));

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
          <Text style={styles.backText}>До списку новин</Text>
        </Pressable>

        {item ? (
          <View style={styles.card}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>
              ID {item.id}, {formatDate(item.date)}
            </Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        ) : (
          <Text style={styles.body}>Новину не знайдено</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  back: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backText: { marginLeft: 6, fontSize: 15, color: COLORS.primary, fontWeight: '600' },
  card: {
    padding: 16,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  category: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  title: { marginTop: 6, fontSize: 22, fontWeight: '700', color: COLORS.text },
  meta: { marginTop: 6, marginBottom: 16, fontSize: 13, color: COLORS.textMuted },
  body: { fontSize: 15, lineHeight: 22, color: COLORS.text },
});

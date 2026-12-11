import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS, LOG_TYPES } from '@/constants/theme';
import { formatDateTime } from '@/utils/format';

export const LOG_ITEM_HEIGHT = 84;

export default function LogListItem({ item }) {
  const type = LOG_TYPES[item.type];

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={[styles.icon, { backgroundColor: `${type.color}1F` }]}>
          <Ionicons name={type.icon} size={22} color={type.color} />
        </View>
        <View style={styles.body}>
          <Text style={[styles.type, { color: type.color }]}>{type.label}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {item.message}
          </Text>
          <Text style={styles.meta}>
            {formatDateTime(item.createdAt)} · {item.actor}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { height: LOG_ITEM_HEIGHT, paddingHorizontal: 16, paddingBottom: 10 },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  icon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 2 },
  type: { fontSize: 13, fontWeight: '700' },
  message: { fontSize: 13, color: COLORS.text },
  meta: { fontSize: 11, color: COLORS.muted },
});

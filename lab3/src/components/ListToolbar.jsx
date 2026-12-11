import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';

export default function ListToolbar({ count, total, active, onOpenFilter, onReset }) {
  return (
    <View style={styles.bar}>
      <Text style={styles.count}>
        Показано: {count} із {total}
      </Text>
      <View style={styles.actions}>
        {active && (
          <Pressable onPress={onReset} hitSlop={8}>
            <Text style={styles.reset}>Скинути</Text>
          </Pressable>
        )}
        <Pressable onPress={onOpenFilter} style={[styles.filter, active && styles.filterActive]}>
          <Ionicons name="options-outline" size={18} color={active ? COLORS.card : COLORS.primary} />
          <Text style={[styles.filterText, active && { color: COLORS.card }]}>Фільтр</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  count: { color: COLORS.muted, fontSize: 14 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  reset: { color: COLORS.danger, fontSize: 14, fontWeight: '600' },
  filter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  filterActive: { backgroundColor: COLORS.primary },
  filterText: { color: COLORS.primary, fontWeight: '600', fontSize: 14 },
});

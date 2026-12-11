import { Pressable, StyleSheet, Text, View } from 'react-native';

import Avatar from '@/components/Avatar';
import StatusBadge from '@/components/StatusBadge';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export const USER_ITEM_HEIGHT = 86;

export default function UserListItem({ item }) {
  const { toggleUserStatus } = useApp();
  const blocked = item.status === 'Заблокований';
  const buttonColor = blocked ? COLORS.success : COLORS.danger;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Avatar name={item.name} background={blocked ? COLORS.muted : COLORS.primary} />
        <View style={styles.body}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {item.role} · {item.email}
          </Text>
          <StatusBadge status={item.status} />
        </View>
        <Pressable
          onPress={() => toggleUserStatus(item)}
          style={[styles.button, { borderColor: buttonColor }]}>
          <Text style={[styles.buttonText, { color: buttonColor }]}>
            {blocked ? 'Розблокувати' : 'Заблокувати'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { height: USER_ITEM_HEIGHT, paddingHorizontal: 16, paddingBottom: 10 },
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
  body: { flex: 1, gap: 3 },
  name: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.muted },
  button: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 6 },
  buttonText: { fontSize: 12, fontWeight: '600' },
});

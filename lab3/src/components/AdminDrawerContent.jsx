import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from 'expo-router/drawer';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Avatar from '@/components/Avatar';
import { COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { ADMIN } from '@/data/mockData';

export default function AdminDrawerContent(props) {
  const insets = useSafeAreaInsets();
  const { signOut } = useApp();

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        <View style={[styles.profile, { paddingTop: insets.top + 20 }]}>
          <Avatar name={ADMIN.name} size={64} background={COLORS.card} color={COLORS.primary} />
          <Text style={styles.name}>{ADMIN.name}</Text>
          <Text style={styles.email}>{ADMIN.email}</Text>
          <Text style={styles.student}>Крамар Д., ІПЗ-24-3</Text>
        </View>
        <View style={styles.items}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable onPress={signOut} style={styles.logout}>
          <Ionicons name="log-out-outline" size={22} color={COLORS.danger} />
          <Text style={styles.logoutText}>Вийти</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.card },
  profile: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 4,
  },
  name: { color: COLORS.card, fontSize: 18, fontWeight: '700', marginTop: 10 },
  email: { color: COLORS.primarySoft, fontSize: 14 },
  student: { color: COLORS.primarySoft, fontSize: 12, marginTop: 6 },
  items: { paddingTop: 10 },
  footer: { borderTopWidth: 1, borderTopColor: COLORS.border, padding: 12 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  logoutText: { color: COLORS.danger, fontSize: 16, fontWeight: '600' },
});

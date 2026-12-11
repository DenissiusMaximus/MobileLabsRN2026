import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Pressable } from 'react-native';

import AdminDrawerContent from '@/components/AdminDrawerContent';
import AppHeader from '@/components/AppHeader';
import { COLORS } from '@/constants/theme';

export default function AdminLayout() {
  const router = useRouter();

  return (
    <Drawer
      drawerContent={(props) => <AdminDrawerContent {...props} />}
      screenOptions={{
        header: (props) => <AppHeader {...props} />,
        drawerActiveTintColor: COLORS.primary,
        drawerActiveBackgroundColor: COLORS.primarySoft,
        drawerInactiveTintColor: COLORS.text,
        drawerType: 'front',
        sceneStyle: { backgroundColor: COLORS.background },
      }}>
      <Drawer.Screen
        name="index"
        options={{
          title: 'Дашборд',
          drawerIcon: ({ color, size }) => <Ionicons name="speedometer-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="news"
        options={{
          title: 'Новини',
          drawerIcon: ({ color, size }) => <Ionicons name="newspaper-outline" size={size} color={color} />,
          headerRight: () => (
            <Pressable onPress={() => router.push('/news/form')} hitSlop={10} style={{ padding: 6 }}>
              <Ionicons name="add-circle-outline" size={24} color={COLORS.card} />
            </Pressable>
          ),
        }}
      />
      <Drawer.Screen
        name="users"
        options={{
          title: 'Користувачі',
          drawerIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="logs"
        options={{
          title: 'Системні логи',
          drawerIcon: ({ color, size }) => <Ionicons name="list-outline" size={size} color={color} />,
        }}
      />
    </Drawer>
  );
}

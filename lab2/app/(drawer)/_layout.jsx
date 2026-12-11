import { StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { STUDENT } from '../../constants/student';
import { COLORS } from '../../constants/theme';

function CustomDrawerContent(props) {
  const { logout, user } = useAuth();

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <Text style={styles.name}>{STUDENT.short}</Text>
        <Text style={styles.meta}>Група {STUDENT.group}</Text>
        <Text style={styles.meta}>{user?.email}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Вийти"
        labelStyle={styles.logoutLabel}
        icon={({ size }) => <Ionicons name="log-out-outline" size={size} color={COLORS.danger} />}
        onPress={logout}
      />
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerTintColor: COLORS.text,
        drawerActiveTintColor: COLORS.primary,
      }}
    >
      <Drawer.Screen
        name="(news)"
        options={{
          title: 'Новини',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="newspaper-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="faq"
        options={{
          title: 'Довідковий центр',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  name: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  meta: { marginTop: 2, fontSize: 13, color: COLORS.textMuted },
  logoutLabel: { color: COLORS.danger },
});

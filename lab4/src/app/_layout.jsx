import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { COLORS } from '../constants/theme';
import { GameProvider } from '../context/GameContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GameProvider>
        <StatusBar style="dark" />
        <Tabs screenOptions={{ tabBarActiveTintColor: COLORS.primary }}>
          <Tabs.Screen
            name="index"
            options={{
              title: 'Гра',
              headerTitle: 'Clicker',
              tabBarIcon: ({ color, size }) => <Ionicons name="game-controller-outline" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="tasks"
            options={{
              title: 'Завдання',
              tabBarIcon: ({ color, size }) => <Ionicons name="list-outline" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="settings"
            options={{
              title: 'Налаштування',
              tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
            }}
          />
        </Tabs>
      </GameProvider>
    </GestureHandlerRootView>
  );
}

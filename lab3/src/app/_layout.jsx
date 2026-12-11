import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import AppHeader from '@/components/AppHeader';
import { COLORS } from '@/constants/theme';
import { AppProvider, useApp } from '@/context/AppContext';

const filterSheet = {
  presentation: 'formSheet',
  headerShown: false,
  sheetAllowedDetents: [0.6, 1],
  sheetGrabberVisible: true,
};

function RootNavigator() {
  const { isAuth } = useApp();

  return (
    <Stack
      screenOptions={{
        header: (props) => <AppHeader {...props} />,
        contentStyle: { backgroundColor: COLORS.background },
      }}>
      <Stack.Protected guard={!isAuth}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isAuth}>
        <Stack.Screen name="(admin)" options={{ headerShown: false }} />
        <Stack.Screen name="news/[id]" options={{ title: 'Деталі новини' }} />
        <Stack.Screen name="news/form" options={{ presentation: 'modal', title: 'Новина' }} />
        <Stack.Screen name="news/filter" options={filterSheet} />
        <Stack.Screen name="users/filter" options={filterSheet} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </AppProvider>
    </GestureHandlerRootView>
  );
}

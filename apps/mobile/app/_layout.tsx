import '../global.css';
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WatermelonThemeProvider } from '@/theme';
import { useThemeStore } from '../src/stores/themeStore';
import { useAuthStore } from '../src/stores/authStore';
import { initSocket } from '../src/services/socket';
import { checkForAppUpdate } from '../src/services/appUpdate';
import { StatusBar } from 'expo-status-bar';
import { PortalHost } from '@rn-primitives/portal';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { GlobalDialog } from '../src/lib/dialog';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 30, // 30s
    },
  },
});

export default function RootLayout() {
  const { mode } = useThemeStore();
  const systemColorScheme = useRNColorScheme();
  const isDark = mode === 'system' ? systemColorScheme === 'dark' : mode === 'dark';
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { setColorScheme } = useNativeWindColorScheme();

  useEffect(() => {
    setColorScheme(isDark ? 'dark' : 'light');
  }, [isDark, setColorScheme]);

  useEffect(() => {
    if (isAuthenticated) {
      initSocket(queryClient);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const timer = setTimeout(() => {
      checkForAppUpdate({ silent: true });
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <WatermelonThemeProvider isDark={isDark}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: isDark ? '#090D16' : '#F8FAFC',
              },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen
              name="group/[id]"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="friend/[id]"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="expense/add"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="expense/[id]"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="settle/index"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="settings/index"
              options={{ presentation: 'card', headerShown: false }}
            />
            <Stack.Screen
              name="settings/ui-showcase"
              options={{ presentation: 'card', headerShown: false }}
            />
          </Stack>
          <PortalHost />
          <GlobalDialog />
        </WatermelonThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import 'react-native-reanimated';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import '../styles/globals.css';

import { useAuth } from '@/hooks/useAuth';
import { AuthGate } from '@/components/auth/AuthGate';
import { WelcomeScreen } from '@/components/ui/WelcomeScreen';
import { GlobalBackground } from '@/components/ui/GlobalBackground';

const CustomTransparentTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: 'transparent',
  },
};

export default function RootLayout() {
  const { session, isLoading } = useAuth();
  const pathname = usePathname();
  const [showWelcome, setShowWelcome] = useState(false);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  // Routes where we DON'T want the honeycomb pattern
  const excludedPatternRoutes = [
    '/',
    '/login',
    '/signup',
    '/home',
  ];
  
  const showBackgroundPattern = !excludedPatternRoutes.includes(pathname);

  // Sync welcome state with authentication
  useEffect(() => {
    if (!isLoading) {
      if (session && !hasShownWelcome) {
        setShowWelcome(true);
        setHasShownWelcome(true);
      } else if (!session) {
        // Reset so welcome can show again on next login
        setHasShownWelcome(false);
      }
    }
  }, [isLoading, !!session, hasShownWelcome]);

  // Show loading state while auth is initializing
  if (isLoading) {
    return <AuthGate isLoading={true} />;
  }

  return (
    <ThemeProvider value={CustomTransparentTheme}>
      <GlobalBackground showPattern={showBackgroundPattern}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' }
          }}
        >
          <Stack.Screen name="(auth)" options={{ animation: 'none' }} />
          <Stack.Screen name="(app)" options={{ animation: 'none' }} />
          <Stack.Screen name="index" options={{ animation: 'none' }} />
        </Stack>
        
        {showWelcome && (
          <WelcomeScreen onStart={() => setShowWelcome(false)} />
        )}
        
        <StatusBar style="light" />
      </GlobalBackground>
    </ThemeProvider>
  );
}

import { useEffect } from 'react';
import { Redirect, router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  const { session, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (session) {
        // Navigate to the main app if logged in
        router.replace('/(app)/home');
      } else {
        // Navigate to authentication flow if logged out
        router.replace('/(auth)/login');
      }
    }
  }, [session, isLoading]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}

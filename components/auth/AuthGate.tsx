import { View, ActivityIndicator } from 'react-native';

interface AuthGateProps {
  isLoading: boolean;
}

export function AuthGate({ isLoading }: AuthGateProps) {
  if (!isLoading) return null;

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );
}

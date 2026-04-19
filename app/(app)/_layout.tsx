import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { Home, Compass, MessageSquare, User, Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';

export default function AppLayout() {
  const { profile } = useAuth();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 24 : 16,
          left: 12,
          right: 12,
          height: 72,
          borderRadius: 36,
          backgroundColor: Platform.OS === 'ios' ? 'transparent' : 'rgba(12, 12, 12, 0.95)',
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.5,
          shadowRadius: 15,
        },
        tabBarIconStyle: {
          width: 'auto',
          height: '100%',
        },
        tabBarItemStyle: {
          height: 72,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          tabBarIcon: ({ focused }) => (
            focused ? (
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.activePill}
              >
                <Home color="#fff" size={20} strokeWidth={3} />
              </LinearGradient>
            ) : (
              <View style={styles.inactiveCircle}>
                <Home color="#64748b" size={24} />
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="discover/index"
        options={{
          tabBarIcon: ({ focused }) => (
            focused ? (
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.activePill}
              >
                <Compass color="#fff" size={20} strokeWidth={3} />
              </LinearGradient>
            ) : (
              <View style={styles.inactiveCircle}>
                <Compass color="#64748b" size={24} />
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="dashboard/index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.centerButtonContainer}>
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                style={styles.centerButton}
              >
                <Plus color="#fff" size={32} strokeWidth={3} />
              </LinearGradient>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="messages/index"
        options={{
          tabBarIcon: ({ focused }) => (
            focused ? (
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.activePill}
              >
                <MessageSquare color="#fff" size={20} strokeWidth={3} />
              </LinearGradient>
            ) : (
              <View style={styles.inactiveCircle}>
                <MessageSquare color="#64748b" size={24} />
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="profile/index"
        options={{
          tabBarIcon: ({ focused }) => (
            focused ? (
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.activePill}
              >
                <User color="#fff" size={20} strokeWidth={3} />
              </LinearGradient>
            ) : (
              <View style={styles.inactiveCircle}>
                <User color="#64748b" size={24} />
              </View>
            )
          ),
        }}
      />
      
      {/* Hidden screens - not shown in tab bar */}
      <Tabs.Screen name="home/menu" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="profile/edit" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="profile/notifications" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="profile/wallet" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="profile/security" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="creator/[id]" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="stream/[id]" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="messages/[conversationId]" options={{ href: null, headerShown: false }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activePill: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  inactiveCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  centerButtonContainer: {
    top: -8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
});

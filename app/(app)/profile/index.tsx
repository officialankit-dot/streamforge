import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { router } from 'expo-router';
import { 
  User, 
  Settings, 
  Bell, 
  CreditCard, 
  ShieldCheck, 
  ChevronRight, 
  LogOut, 
  Plus, 
  Tv,
  Diamond,
  Edit2
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface MenuItemProps {
  icon: React.ElementType;
  title: string;
  color: string;
  onPress: () => void;
  showDivider?: boolean;
}

const MenuItem = ({ icon: Icon, title, color, onPress, showDivider = true }: MenuItemProps) => (
  <View>
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <Icon color={color} size={22} />
      </View>
      <Text style={styles.menuTitle}>{title}</Text>
      <ChevronRight color="#475569" size={20} />
    </TouchableOpacity>
    {showDivider && <View style={styles.divider} />}
  </View>
);

export default function MyProfileScreen() {
  const { profile, signOut } = useAuth();

  if (!profile) return <View style={styles.container} />;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      
      {/* Header Bar */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={styles.headerLogoPill}>
            <Tv color="#fff" size={16} fill="#fff" />
          </View>
          <Text style={styles.headerTitle}>Account</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.headerIconBtn}
            onPress={() => router.push('/(app)/profile/notifications')}
          >
            <Bell color="#fff" size={20} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.createBtn}
            onPress={() => router.push('/dashboard')}
          >
            <Plus color="#fb2c36" size={18} strokeWidth={3} />
            <Text style={styles.createBtnText}>Create</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <LinearGradient
              colors={['#fb2c36', '#b91c1c']}
              style={styles.avatarBorder}
            >
              <Image 
                source={{ uri: profile.avatar_url || 'https://i.pravatar.cc/150' }} 
                style={styles.avatar} 
              />
            </LinearGradient>
            <View style={styles.statusBadge} />
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.displayName}>{profile?.display_name || profile?.username || 'Gamer'}</Text>
            <Text style={styles.statusText}>Offline</Text>
          </View>

          <TouchableOpacity 
            style={styles.editIconBtn}
            onPress={() => router.push('/(app)/profile/edit')}
          >
            <Edit2 color="#fb2c36" size={20} />
          </TouchableOpacity>
        </View>

        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          <MenuItem 
            icon={User} 
            title="My Channel" 
            color="#fb2c36" 
            onPress={() => router.push(`/(app)/creator/${profile.id}`)} 
          />
          <MenuItem 
            icon={Diamond} 
            title="Subscriptions" 
            color="#22c55e" 
            onPress={() => Alert.alert('Premium Features', 'Subscription management is coming in the next update!')} 
          />
          <MenuItem 
            icon={CreditCard} 
            title="Wallet & Payments" 
            color="#3b82f6" 
            onPress={() => router.push('/(app)/profile/wallet')} 
          />
          
          <View style={{ height: 32 }} />

          <MenuItem 
            icon={User} 
            title="Profile" 
            color="#f59e0b" 
            onPress={() => router.push('/(app)/profile/edit')} 
          />
          <MenuItem 
            icon={Bell} 
            title="Notification" 
            color="#ec4899" 
            onPress={() => router.push('/(app)/profile/notifications')} 
          />
          <MenuItem 
            icon={Settings} 
            title="Preferences" 
            color="#3b82f6" 
            onPress={() => Alert.alert('Settings', 'App preferences are being optimized.')} 
          />
          <MenuItem 
            icon={ShieldCheck} 
            title="Security" 
            color="#10b981" 
            onPress={() => Alert.alert('Security', 'Two-factor authentication is under development.')} 
          />
          <MenuItem 
            icon={LogOut} 
            title="Logout" 
            color="#ef4444" 
            onPress={signOut}
            showDivider={false}
          />
        </View>

        {/* Footer Space for Tab Bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerLogoPill: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#fb2c36',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#fb2c36',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(251, 44, 54, 0.1)',
  },
  createBtnText: {
    color: '#fb2c36',
    fontWeight: '900',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarBorder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    padding: 2.5,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 36,
    backgroundColor: '#111',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#64748b',
    borderWidth: 2.5,
    borderColor: '#111',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  displayName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '700',
  },
  editIconBtn: {
    padding: 10,
  },
  menuContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 32,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginLeft: 72,
  },
});


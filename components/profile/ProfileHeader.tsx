import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageSquare, UserPlus, Settings, Share2, MoreHorizontal } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface StatProps {
  label: string;
  value: string | number;
}

const Stat = ({ label, value }: StatProps) => (
  <View style={styles.statContainer}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

interface ProfileHeaderProps {
  avatarUrl?: string | null;
  username: string;
  displayName: string;
  category: string;
  bio?: string | null;
  platformLinks?: Array<{ platform: string; url: string }>;
  isMyProfile?: boolean;
  onEditPress?: () => void;
  onMessagePress?: () => void;
  messagingStatus?: boolean;
}

export function ProfileHeader({
  avatarUrl,
  username,
  displayName,
  category,
  bio,
  platformLinks,
  isMyProfile,
  onEditPress,
  onMessagePress,
  messagingStatus,
}: ProfileHeaderProps) {
  // Mocking stats
  const mockStats = { streams: 24, followers: '1.2k', following: 148 };

  return (
    <View style={styles.container}>
      {/* Banner */}
      <View style={styles.bannerWrapper}>
        <LinearGradient
          colors={['#7c3aed', '#06b6d4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        />
        <View style={styles.bannerOverlay}>
          <TouchableOpacity style={styles.bannerAction}>
            <Share2 color="#fff" size={20} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bannerAction}>
            <MoreHorizontal color="#fff" size={20} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Avatar Overlay */}
      <View style={styles.profileInfoWrapper}>
        <View style={styles.avatarRow}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#7c3aed', '#06b6d4']}
              style={styles.avatarBorder}
            >
              {avatarUrl ? (
                <Image source={{ uri: avatarUrl }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{username.charAt(0).toUpperCase()}</Text>
                </View>
              )}
            </LinearGradient>
            <View style={styles.onlineStatus} />
          </View>

          <View style={styles.statsRow}>
            <Stat value={mockStats.followers} label="Followers" />
            <View style={styles.statDivider} />
            <Stat value={mockStats.following} label="Following" />
            <View style={styles.statDivider} />
            <Stat value={mockStats.streams} label="Streams" />
          </View>
        </View>

        {/* Identity Section */}
        <View style={styles.identitySection}>
          <Text style={styles.displayName}>{displayName}</Text>
          <Text style={styles.username}>@{username} • <Text style={styles.categoryText}>{category}</Text></Text>
          {bio && <Text style={styles.bioText}>{bio}</Text>}
        </View>

        {/* Actions Row */}
        <View style={styles.actionsRow}>
          {isMyProfile ? (
            <TouchableOpacity style={styles.primaryAction} onPress={onEditPress}>
              <LinearGradient
                colors={['#7c3aed', '#06b6d4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionInner}
              >
                <Settings color="#fff" size={18} />
                <Text style={styles.actionText}>Edit Profile</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={styles.primaryAction}>
                <LinearGradient
                  colors={['#7c3aed', '#06b6d4']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.actionInner}
                >
                  <UserPlus color="#fff" size={18} />
                  <Text style={styles.actionText}>Follow</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.secondaryAction}
                onPress={onMessagePress}
                disabled={messagingStatus}
              >
                <MessageSquare color="#fff" size={18} />
                <Text style={styles.actionText}>Message</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#050505',
    paddingBottom: 24,
  },
  bannerWrapper: {
    height: 180,
    width: '100%',
  },
  banner: {
    flex: 1,
  },
  bannerOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    gap: 12,
  },
  bannerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfoWrapper: {
    marginTop: -50,
    paddingHorizontal: 24,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarBorder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 3,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: '#111',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '900',
    color: '#fff',
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22c55e',
    borderWidth: 3,
    borderColor: '#050505',
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 10,
    marginLeft: 10,
  },
  statContainer: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  statValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  identitySection: {
    marginBottom: 24,
  },
  displayName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  username: {
    color: '#94a3b8',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  categoryText: {
    color: '#7c3aed',
  },
  bioText: {
    color: '#e2e8f0',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryAction: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionInner: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  secondaryAction: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  actionText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 15,
  },
});


import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, ArrowLeft, Heart, MessageSquare, User, Radio, Star, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'follow',
    user: 'GamingLegend',
    content: 'started following you',
    time: '2m ago',
    icon: <User color="#fb2c36" size={16} />,
    unread: true,
  },
  {
    id: '2',
    type: 'live',
    user: 'ProStreamer',
    content: 'is live now: Pro FPS Tournament Finals!',
    time: '15m ago',
    icon: <Radio color="#fb2c36" size={16} />,
    unread: true,
  },
  {
    id: '3',
    type: 'comment',
    user: 'Fanatic101',
    content: 'commented on your video "Epic Win"',
    time: '1h ago',
    icon: <MessageSquare color="#fb2c36" size={16} />,
    unread: false,
  },
  {
    id: '4',
    type: 'like',
    user: 'ElitePlayer',
    content: 'liked your recent stream highlight',
    time: '3h ago',
    icon: <Heart color="#fb2c36" size={16} />,
    unread: false,
  },
  {
    id: '5',
    type: 'system',
    user: 'StreamForge Bot',
    content: 'Your payout was successfully processed.',
    time: '1d ago',
    icon: <Star color="#f59e0b" size={16} />,
    unread: false,
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backBtn}
        >
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <TouchableOpacity>
            <Text style={styles.markReadText}>Mark all as read</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {MOCK_NOTIFICATIONS.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.notificationCard, item.unread && styles.unreadCard]}>
              <View style={[styles.iconWrapper, { backgroundColor: item.type === 'system' ? '#f59e0b20' : '#fb2c3620' }]}>
                {item.icon}
              </View>
              <View style={styles.notificationContent}>
                <View style={styles.userRow}>
                  <Text style={styles.userName}>{item.user}</Text>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
                <Text style={styles.messageText}>{item.content}</Text>
              </View>
              {item.unread && <View style={styles.unreadDot} />}
              <ChevronRight color="rgba(255, 255, 255, 0.2)" size={16} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.viewHistoryBtn}>
          <Text style={styles.viewHistoryText}>View notification history</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 0.5,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  markReadText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fb2c36',
  },
  list: {
    gap: 12,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  unreadCard: {
    backgroundColor: 'rgba(251, 44, 54, 0.05)',
    borderColor: 'rgba(251, 44, 54, 0.15)',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  notificationContent: {
    flex: 1,
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  userName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
  },
  timeText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
  },
  messageText: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fb2c36',
    marginRight: 8,
  },
  viewHistoryBtn: {
    marginTop: 32,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  viewHistoryText: {
    color: '#64748b',
    fontWeight: '700',
    fontSize: 14,
  },
});

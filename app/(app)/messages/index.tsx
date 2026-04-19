import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  ScrollView,
} from 'react-native';
import { MessageSquare } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { Search, Users, Tally3, UserCircle2, Clock } from 'lucide-react-native';
import { CreateChatOverlay } from '@/components/messages/CreateChatOverlay';
import { Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ConversationPreview {
  conversationId: string;
  otherUser: {
    id: string;
    username: string;
    avatar_url?: string;
  };
  lastMessage?: {
    content: string;
    createdAt: string;
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 0,
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fb2c36',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 18,
  },
  conversationInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  lastMessage: {
    fontSize: 12,
    color: '#888888',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    color: '#666666',
    fontSize: 15,
    textAlign: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 10,
    fontSize: 15,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  tabItem: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
  },
  activeTabItem: {
    backgroundColor: 'rgba(251, 44, 54, 0.15)',
  },
  tabText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '700',
  },
  activeTabText: {
    color: '#fb2c36',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    color: '#64748b',
  },
  badge: {
    backgroundColor: '#fb2c36',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22c55e',
    borderWidth: 2,
    borderColor: '#000',
  },
  fab: {
    position: 'absolute',
    bottom: 100, // Positioned above the custom tab bar
    right: 20,
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 15,
  },
  fabGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
});

export default function MessagesScreen() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<ConversationPreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'channels' | 'direct'>('all');

  useEffect(() => {
    if (user?.id) {
      fetchConversations();

      // Subscribe to new messages
      const subscription = supabase
        .channel(`user_messages:${user.id}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'messages',
          },
          () => {
            fetchConversations();
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [user?.id]);

  const fetchConversations = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      // Get all conversation IDs for current user
      const { data: participantData } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('user_id', user.id);

      if (!participantData || participantData.length === 0) {
        setConversations([]);
        return;
      }

      const conversationIds = participantData.map((p) => p.conversation_id);

      // Get other participants
      const { data: otherParticipants } = await supabase
        .from('conversation_participants')
        .select('conversation_id, user_id')
        .in('conversation_id', conversationIds)
        .neq('user_id', user.id);

      if (!otherParticipants) {
        setConversations([]);
        return;
      }

      // Get profiles of other users
      const otherUserIds = [...new Set(otherParticipants.map((p) => p.user_id))];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, username, avatar_url')
        .in('id', otherUserIds);

      // Get last message for each conversation
      const { data: messages } = await supabase
        .from('messages')
        .select('conversation_id, content, created_at')
        .in('conversation_id', conversationIds)
        .order('created_at', { ascending: false });

      // Build conversation list
      const conversationMap = new Map<string, ConversationPreview>();

      otherParticipants.forEach((participant) => {
        const profile = profiles?.find((p) => p.id === participant.user_id);
        if (profile && !conversationMap.has(participant.conversation_id)) {
          const lastMsg = messages?.find(
            (m) => m.conversation_id === participant.conversation_id
          );
          conversationMap.set(participant.conversation_id, {
            conversationId: participant.conversation_id,
            otherUser: {
              id: profile.id,
              username: profile.username,
              avatar_url: profile.avatar_url,
            },
            lastMessage: lastMsg
              ? {
                  content: lastMsg.content,
                  createdAt: lastMsg.created_at,
                }
              : undefined,
          });
        }
      });

      setConversations(Array.from(conversationMap.values()));
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.otherUser.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conv.lastMessage?.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    // In this basic version, we'll mark users with 'channel' or 'group' in their name as such
    // In a real app, this would be a field in the database
    const isChannel = conv.otherUser.username.toLowerCase().includes('channel');
    const isDirect = !isChannel;

    if (activeTab === 'channels') return matchesSearch && isChannel;
    if (activeTab === 'direct') return matchesSearch && isDirect;
    return matchesSearch;
  });

  const renderConversationItem = ({
    item,
  }: {
    item: ConversationPreview;
  }) => {
    // Mock timestamp and unread count for UI demo
    const time = "1:19 PM";
    const unreadCount = item.otherUser.username.length % 3 === 0 ? Math.floor(Math.random() * 5) + 1 : 0;

    return (
      <TouchableOpacity
        onPress={() => router.push(`/(app)/messages/${item.conversationId}`)}
        activeOpacity={0.7}
      >
        <View style={styles.conversationItem}>
          <View style={styles.avatar}>
            {item.otherUser.avatar_url ? (
              <Image
                source={{ uri: item.otherUser.avatar_url }}
                style={{ width: '100%', height: '100%', borderRadius: 24 }}
              />
            ) : (
              <Text style={styles.avatarText}>
                {item.otherUser.username.charAt(0).toUpperCase()}
              </Text>
            )}
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.conversationInfo}>
            <View style={styles.itemHeader}>
              <Text style={styles.username} numberOfLines={1}>
                {item.otherUser.username}
              </Text>
              <Text style={styles.timeText}>{time}</Text>
            </View>
            <View style={styles.itemFooter}>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.lastMessage?.content || "No messages yet"}
              </Text>
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const handleAction = (type: 'group' | 'channel' | 'individual') => {
    if (type === 'individual') {
      router.push('/discover'); // Link to user discovery for new chat
    } else {
      console.log(`Creating ${type}...`); // Placeholder for future expansion
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#fb2c36" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <MessageSquare color="#ffffff" size={32} strokeWidth={2.5} />
            <Text style={styles.headerTitle}>Messages</Text>
          </View>
          <TouchableOpacity style={styles.headerIcon}>
            <Search color="#fff" size={24} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search color="#64748b" size={18} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search chats..."
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
          contentContainerStyle={{ paddingRight: 40 }}
        >
          {['all', 'channels', 'direct'].map((tab) => (
            <TouchableOpacity 
              key={tab}
              onPress={() => setActiveTab(tab as any)}
              style={[
                styles.tabItem,
                activeTab === tab && styles.activeTabItem
              ]}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>
                {tab === 'all' ? 'All Chats' : tab === 'channels' ? 'Channels' : 'Personal'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredConversations}
        renderItem={renderConversationItem}
        keyExtractor={(item) => item.conversationId}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {searchQuery ? "No chats match your search" : "No conversations yet. Find a creator to message!"}
            </Text>
          </View>
        }
      />

      {/* Messaging FAB */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => setIsMenuVisible(true)}
      >
        <LinearGradient
          colors={['#fb2c36', '#b91c1c']}
          style={styles.fabGradient}
        >
          <Plus color="#fff" size={32} strokeWidth={3} />
        </LinearGradient>
      </TouchableOpacity>

      <CreateChatOverlay 
        isVisible={isMenuVisible}
        onClose={() => setIsMenuVisible(false)}
        onAction={handleAction}
      />
    </SafeAreaView>
  );
}

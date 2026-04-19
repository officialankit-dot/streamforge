import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import * as Linking from 'expo-linking';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ClipsGrid } from '@/components/profile/ClipsGrid';
import { ArrowLeft } from 'lucide-react-native';

interface Creator {
  id: string;
  username: string;
  display_name?: string;
  category: string;
  avatar_url?: string;
  bio?: string;
  platform_links: Array<{ platform: string; url: string }>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ffffff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#64748b',
    fontSize: 16,
  },
});

export default function CreatorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [creator, setCreator] = useState<Creator | null>(null);
  const [loading, setLoading] = useState(true);
  const [messaging, setMessaging] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCreator();
    }
  }, [id]);

  const fetchCreator = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single();

      if (!error && data) {
        setCreator(data as Creator);
      }
    } catch (err) {
      console.error('Error fetching creator:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMessage = async () => {
    if (!user?.id || !creator?.id) return;

    setMessaging(true);
    try {
      // Check if conversation exists
      const { data: existing } = await supabase
        .from('conversations')
        .select('id')
        .in('id', (
          await supabase
            .from('conversation_participants')
            .select('conversation_id')
            .eq('user_id', user.id)
        ).data?.map((p: any) => p.conversation_id) || [])
        .limit(1)
        .single();

      let conversationId = existing?.id;

      if (!conversationId) {
        // Create new conversation
        const { data: newConv, error: convError } = await supabase
          .from('conversations')
          .insert({})
          .select('id')
          .single();

        if (convError || !newConv) {
          Alert.alert('Error', 'Failed to create conversation');
          return;
        }

        conversationId = newConv.id;

        // Add participants
        await supabase.from('conversation_participants').insert([
          { conversation_id: conversationId, user_id: user.id },
          { conversation_id: conversationId, user_id: creator.id },
        ]);
      }

      router.push(`/(app)/messages/${conversationId}`);
    } catch (err) {
      Alert.alert('Error', 'Failed to open conversation');
    } finally {
      setMessaging(false);
    }
  };

  const openPlatformLink = async (url: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Cannot open this link');
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to open link');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4f46e5" />
        </View>
      </SafeAreaView>
    );
  }

  if (!creator) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.errorText}>Creator not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header with back navigation could be added here if not managed by router */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>@{creator.username}</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ProfileHeader 
          avatarUrl={creator.avatar_url}
          username={creator.username}
          displayName={creator.display_name || creator.username}
          category={creator.category || 'Creator'}
          bio={creator.bio}
          platformLinks={creator.platform_links || []}
          isMyProfile={false}
          onMessagePress={handleMessage}
          messagingStatus={messaging}
        />
        <ClipsGrid />
      </ScrollView>
    </SafeAreaView>
  );
}

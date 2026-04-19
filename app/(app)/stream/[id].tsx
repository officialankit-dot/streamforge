import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  X, 
  Heart, 
  Share2, 
  Send, 
  ChevronRight, 
  Crown, 
  Gift,
  ArrowRight
} from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const { width, height } = Dimensions.get('window');

const MOCK_CHAT = [
  { id: '1', user: 'rc0ut', message: 'sent a superchat', type: 'superchat' },
  { id: '2', user: 'Huter', message: 'are op gameplay', type: 'message' },
  { id: '3', user: 'sc0ut Ka jalra fan', message: 'Shout out pls sit big fan', type: 'message' },
  { id: '4', user: 'Yt gamer', message: 'This is op', type: 'message' },
];

export default function StreamViewScreen() {
  const { id } = useLocalSearchParams();
  const [chatMessage, setChatMessage] = useState('');

  return (
    <View style={styles.container}>
      {/* Mock Video Placeholder */}
      <View style={styles.videoPlaceholder}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000' }} 
          style={styles.backgroundImage} 
        />
        <View style={styles.videoOverlay} />
      </View>

      <SafeAreaView style={styles.overlayContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.creatorInfo}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100' }} 
              style={styles.avatar} 
            />
            <View>
              <Text style={styles.username}>sc0ut op</Text>
              <Text style={styles.viewCount}>233K viewers</Text>
            </View>
            <TouchableOpacity 
              style={styles.followBtn}
              onPress={() => Alert.alert('Follow', 'You are now following sc0ut op!')}
            >
              <Text style={styles.followBtnText}>Follow</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <X color="#fff" size={24} />
          </TouchableOpacity>
        </View>

        {/* Chat List */}
        <View style={styles.chatContainer}>
          <FlatList
            data={MOCK_CHAT}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatList}
            renderItem={({ item }) => (
              <View style={styles.chatBubble}>
                <Image source={{ uri: `https://i.pravatar.cc/50?u=${item.user}` }} style={styles.chatAvatar} />
                <View>
                  <Text style={styles.chatUser}>{item.user}</Text>
                  <Text style={[styles.chatText, item.type === 'superchat' && styles.superchatText]}>
                    {item.message}
                  </Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Bottom Actions */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.bottomSection}
        >
          <View style={styles.inputRow}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Add chat..."
                placeholderTextColor="#94a3b8"
                value={chatMessage}
                onChangeText={setChatMessage}
              />
              <TouchableOpacity 
                style={styles.sendIconBtn}
                onPress={() => {
                  if (chatMessage.trim()) {
                    Alert.alert('Chat', 'Message sent to stream!');
                    setChatMessage('');
                  }
                }}
              >
                <LinearGradient
                  colors={['#fb2c36', '#b91c1c']}
                  style={styles.sendIconInner}
                >
                  <ArrowRight color="#fff" size={18} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => Alert.alert('Support Creator', 'Premium gifting features are coming soon!')}
            >
              <LinearGradient
                colors={['#fb2c36', '#b91c1c']}
                style={styles.actionBtnInner}
              >
                <Crown color="#fff" size={22} fill="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoPlaceholder: {
    ...StyleSheet.absoluteFillObject,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 5, 5, 0.3)',
  },
  overlayContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  username: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  viewCount: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
  },
  followBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  followBtnText: {
    color: '#fb2c36',
    fontWeight: '800',
    fontSize: 12,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  chatList: {
    gap: 12,
  },
  chatBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chatAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#fff',
  },
  chatUser: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '700',
  },
  chatText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  superchatText: {
    color: '#fb2c36',
  },
  bottomSection: {
    paddingBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingLeft: 20,
    paddingRight: 6,
    height: 54,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  sendIconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
  },
  sendIconInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
  },
  actionBtnInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

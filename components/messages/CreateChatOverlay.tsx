import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  Platform,
} from 'react-native';
import { Users, Tally3, UserPlus, X } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CreateChatOverlayProps {
  isVisible: boolean;
  onClose: () => void;
  onAction: (type: 'group' | 'channel' | 'individual') => void;
}

export function CreateChatOverlay({ isVisible, onClose, onAction }: CreateChatOverlayProps) {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0, 0, 0, 0.4)' }]} />
        
        <View style={styles.menuContainer}>
          <Text style={styles.menuTitle}>New Interaction</Text>
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => { onAction('group'); onClose(); }}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
              <Users color="#22c55e" size={24} />
            </View>
            <View>
              <Text style={styles.itemTitle}>New Group</Text>
              <Text style={styles.itemSub}>Chat with multiple users</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => { onAction('channel'); onClose(); }}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Tally3 color="#3b82f6" size={24} style={{ transform: [{ rotate: '90deg' }] }} />
            </View>
            <View>
              <Text style={styles.itemTitle}>New Channel</Text>
              <Text style={styles.itemSub}>Broadcast to subscribers</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => { onAction('individual'); onClose(); }}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(251, 44, 54, 0.15)' }]}>
              <UserPlus color="#fb2c36" size={24} />
            </View>
            <View>
              <Text style={styles.itemTitle}>New Chat</Text>
              <Text style={styles.itemSub}>Direct message a creator</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <LinearGradient
              colors={['#333', '#111']}
              style={styles.closeCircle}
            >
              <X color="#fff" size={24} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 100,
  },
  menuContainer: {
    width: '90%',
    backgroundColor: '#121212',
    borderRadius: 32,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 25,
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  },
  itemSub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  closeBtn: {
    marginTop: 20,
    alignSelf: 'center',
  },
  closeCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});

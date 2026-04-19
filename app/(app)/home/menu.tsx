import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

const styles = StyleSheet.create({
  menuButton: {
    padding: 12,
    marginRight: 8,
  },
  menuButtonText: {
    fontSize: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  menuPanel: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
  },
  panelHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#2a2a2a',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 20,
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  menuItemIcon: {
    fontSize: 20,
  },
  dangerItem: {
    borderBottomWidth: 0,
  },
  dangerItemText: {
    color: '#ff3b5f',
  },
  closeButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  closeButtonText: {
    color: '#888888',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default function MenuModal() {
  const [isVisible, setIsVisible] = useState(false);
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.replace('/(auth)/login');
    } catch (error) {
      Alert.alert('Error', 'Failed to logout');
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.menuButton} onPress={() => setIsVisible(true)}>
        <Text style={styles.menuButtonText}>⋮</Text>
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <SafeAreaView style={styles.modalOverlay}>
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setIsVisible(false)}
          >
            <View style={styles.menuPanel}>
              <View style={styles.panelHandle} />
              <Text style={styles.menuTitle}>Menu</Text>

              {/* Edit Profile */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsVisible(false);
                  router.push('/(app)/profile');
                }}
              >
                <Text style={styles.menuItemIcon}>✏️</Text>
                <Text style={styles.menuItemText}>Edit Profile</Text>
              </TouchableOpacity>

              {/* Settings */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsVisible(false);
                  Alert.alert('Settings', 'Settings coming soon');
                }}
              >
                <Text style={styles.menuItemIcon}>⚙️</Text>
                <Text style={styles.menuItemText}>Settings</Text>
              </TouchableOpacity>

              {/* Tips */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsVisible(false);
                  Alert.alert('Tips & Tricks', 'Tips coming soon');
                }}
              >
                <Text style={styles.menuItemIcon}>💡</Text>
                <Text style={styles.menuItemText}>Tips & Tricks</Text>
              </TouchableOpacity>

              {/* Go Pro */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsVisible(false);
                  Alert.alert('StreamForge Pro', 'Premium features coming soon');
                }}
              >
                <Text style={styles.menuItemIcon}>👑</Text>
                <Text style={styles.menuItemText}>Go Pro</Text>
              </TouchableOpacity>

              {/* Help */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsVisible(false);
                  Alert.alert('Help & Support', 'Help center coming soon');
                }}
              >
                <Text style={styles.menuItemIcon}>❓</Text>
                <Text style={styles.menuItemText}>Help & Support</Text>
              </TouchableOpacity>

              {/* Logout */}
              <TouchableOpacity
                style={[styles.menuItem, styles.dangerItem]}
                onPress={() => {
                  setIsVisible(false);
                  Alert.alert('Logout', 'Are you sure you want to logout?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Logout', onPress: handleLogout, style: 'destructive' },
                  ]);
                }}
              >
                <Text style={styles.menuItemIcon}>🚪</Text>
                <Text style={[styles.menuItemText, styles.dangerItemText]}>Logout</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.closeButton} onPress={() => setIsVisible(false)}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>
    </>
  );
}

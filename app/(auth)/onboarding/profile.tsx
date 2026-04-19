import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

const CATEGORIES = [
  'Gamer',
  'Coder',
  'Dancer',
  'Vlogger',
  'Racer',
  'Chef',
  'Artist',
  'Musician',
  'Fitness',
  'Other',
];

const PLATFORMS = [
  { id: 'youtube', label: 'YouTube', placeholder: 'youtube.com/@yourhandle', icon: '📺' },
  { id: 'twitch', label: 'Twitch', placeholder: 'twitch.tv/yourhandle', icon: '🎮' },
  { id: 'instagram', label: 'Instagram', placeholder: '@yourhandle', icon: '📷' },
  { id: 'facebook', label: 'Facebook', placeholder: 'facebook.com/yourprofile', icon: '👥' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  header: {
    marginBottom: 32,
  },
  stepIndicator: {
    fontSize: 12,
    color: '#888888',
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaaaaa',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 28,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#aaaaaa',
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  inputFocused: {
    borderColor: '#fb2c36',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  statusText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
  },
  statusAvailable: {
    color: '#10b981',
  },
  statusUnavailable: {
    color: '#ef4444',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  categoryButton: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: '#2a2a2a',
    alignItems: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#fb2c36',
    borderColor: '#fb2c36',
  },
  categoryButtonText: {
    color: '#aaaaaa',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
  categoryButtonTextActive: {
    color: '#ffffff',
  },
  platformSection: {
    marginBottom: 18,
  },
  platformLabel: {
    color: '#aaaaaa',
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  finishButton: {
    backgroundColor: '#fb2c36',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
  finishButtonDisabled: {
    backgroundColor: '#2a2a2a',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: -0.3,
  },
});

export default function ProfileOnboardingScreen() {
  const { user } = useAuth();
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [platformLinks, setPlatformLinks] = useState<Record<string, string>>({
    youtube: '',
    twitch: '',
    instagram: '',
    facebook: '',
  });
  const [isAvailable, setIsAvailable] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [loading, setLoading] = useState(false);

  const checkUsernameAvailability = async (value: string) => {
    if (!value || value.length < 3) {
      setIsAvailable(false);
      return;
    }

    setCheckingUsername(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', value.toLowerCase())
        .single();

      if (error?.code === 'PGRST116') {
        setIsAvailable(true);
      } else if (!error && data) {
        setIsAvailable(false);
      }
    } catch (err) {
      setIsAvailable(false);
    } finally {
      setCheckingUsername(false);
    }
  };

  const handleFinish = async () => {
    if (!username || !isAvailable) {
      Alert.alert('Error', 'Please choose a valid and available username');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category');
      return;
    }

    const hasAtLeastOnePlatform = Object.values(platformLinks).some((url) => url.trim());
    if (!hasAtLeastOnePlatform) {
      Alert.alert('Error', 'Please add at least one platform link');
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    setLoading(true);
    try {
      const links = Object.entries(platformLinks)
        .filter(([, url]) => url.trim())
        .map(([platform, url]) => ({
          platform,
          url,
        }));

      const { error } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          username: username.toLowerCase(),
          display_name: displayName || null,
          bio: bio || null,
          category: selectedCategory.toLowerCase(),
          platform_links: links,
          is_onboarded: true,
        });

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      router.replace('/(app)/home');
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const hasAtLeastOnePlatform = Object.values(platformLinks).some((url) => url.trim());
  const isFormValid = username && isAvailable && selectedCategory && hasAtLeastOnePlatform;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.stepIndicator}>Setup Your Profile</Text>
            <Text style={styles.title}>Complete Your Profile</Text>
            <Text style={styles.subtitle}>Add all details to get started with StreamForge</Text>
          </View>

          {/* Username */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>👤 Username</Text>
            <TextInput
              style={styles.input}
              placeholder="johndoe"
              placeholderTextColor="#666666"
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                checkUsernameAvailability(text);
              }}
              editable={!loading}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={20}
            />
            {username && !checkingUsername && (
              <Text
                style={[
                  styles.statusText,
                  isAvailable ? styles.statusAvailable : styles.statusUnavailable,
                ]}
              >
                {isAvailable ? '✓ Username available' : '✗ Username not available'}
              </Text>
            )}
            {checkingUsername && (
              <ActivityIndicator color="#fb2c36" style={{ marginTop: 8 }} size="small" />
            )}
          </View>

          {/* Display Name */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>✨ Display Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe (Optional)"
              placeholderTextColor="#666666"
              value={displayName}
              onChangeText={setDisplayName}
              editable={!loading}
              maxLength={50}
            />
          </View>

          {/* Bio */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>💬 Bio</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Tell us about yourself... (Optional)"
              placeholderTextColor="#666666"
              value={bio}
              onChangeText={setBio}
              editable={!loading}
              multiline
              maxLength={200}
            />
          </View>

          {/* Category */}
          <Text style={styles.sectionTitle}>🎯 Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(category)}
                disabled={loading}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === category && styles.categoryButtonTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Platform Links */}
          <Text style={styles.sectionTitle}>🔗 Platform Links</Text>
          <Text style={{ color: '#ff3b5f', fontSize: 12, fontWeight: '700', marginBottom: 16 }}>
            * Add at least one platform
          </Text>
          {PLATFORMS.map(({ id, label, placeholder, icon }) => (
            <View key={id} style={styles.platformSection}>
              <Text style={styles.platformLabel}>
                {icon} {label}
              </Text>
              <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="#666666"
                value={platformLinks[id]}
                onChangeText={(text) =>
                  setPlatformLinks((prev) => ({ ...prev, [id]: text }))
                }
                editable={!loading}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          ))}

          {/* Finish Button */}
          <TouchableOpacity
            style={[styles.finishButton, !isFormValid && styles.finishButtonDisabled]}
            onPress={handleFinish}
            disabled={loading || !isFormValid}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>✅ COMPLETE SETUP</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

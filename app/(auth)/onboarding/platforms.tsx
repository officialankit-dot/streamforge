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
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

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
    color: '#64748b',
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 8,
  },
  requiredText: {
    color: '#ff3b5f',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 24,
  },
  platformSection: {
    marginBottom: 20,
  },
  platformLabel: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 12,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  platformLabelText: {
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  finishButton: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 32,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  finishButtonDisabled: {
    backgroundColor: '#2a2a2a',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});

export default function PlatformsScreen() {
  const { user } = useAuth();
  const [platformLinks, setPlatformLinks] = useState<Record<string, string>>({
    youtube: '',
    twitch: '',
    instagram: '',
    facebook: '',
  });
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    // Check that at least one platform is filled
    const hasAtLeastOne = Object.values(platformLinks).some((url) => url.trim());
    if (!hasAtLeastOne) {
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
        .update({
          platform_links: links,
          is_onboarded: true,
        })
        .eq('id', user.id);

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

  const hasAtLeastOne = Object.values(platformLinks).some((url) => url.trim());

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.stepIndicator}>Step 3 of 3</Text>
            <Text style={styles.title}>Your Platform Links</Text>
            <Text style={styles.subtitle}>
              Add at least one platform where you create content
            </Text>
            <Text style={styles.requiredText}>* At least one link required</Text>
          </View>

          {/* Platform Inputs */}
          {PLATFORMS.map(({ id, label, placeholder, icon }) => (
            <View key={id} style={styles.platformSection}>
              <Text style={styles.platformLabel}>
                <Text>{icon} </Text>
                <Text style={styles.platformLabelText}>{label}</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="#64748b"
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
            style={[
              styles.finishButton,
              (!hasAtLeastOne || loading) && styles.finishButtonDisabled,
            ]}
            onPress={handleFinish}
            disabled={loading || !hasAtLeastOne}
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

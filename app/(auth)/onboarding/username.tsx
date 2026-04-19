import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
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
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 12,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  statusText: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
  },
  statusAvailable: {
    color: '#10b981',
  },
  statusUnavailable: {
    color: '#ff3b5f',
  },
  nextButton: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  nextButtonDisabled: {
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

export default function UsernameScreen() {
  const { user } = useAuth();
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);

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
        // No records found, username is available
        setIsAvailable(true);
      } else if (!error && data) {
        // Username already taken
        setIsAvailable(false);
      }
    } catch (err) {
      setIsAvailable(false);
    } finally {
      setCheckingUsername(false);
    }
  };

  const handleNext = async () => {
    if (!username || !isAvailable) {
      Alert.alert('Error', 'Please enter a valid and available username');
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          username: username.toLowerCase(),
          is_onboarded: false,
          category: '',
          platform_links: [],
        });

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      router.push('/(auth)/onboarding/category');
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.stepIndicator}>Step 1 of 3</Text>
            <Text style={styles.title}>Choose Your Username</Text>
            <Text style={styles.subtitle}>This is how creators will find you</Text>
          </View>

          {/* Username Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>👤 Username</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="johndoe"
                placeholderTextColor="#64748b"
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
              {checkingUsername && (
                <ActivityIndicator
                  color="#4f46e5"
                  style={{ marginLeft: 12 }}
                  size="small"
                />
              )}
            </View>

            {/* Availability Status */}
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
          </View>

          {/* Next Button */}
          <TouchableOpacity
            style={[
              styles.nextButton,
              (!isAvailable || loading) && styles.nextButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={loading || !isAvailable}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>NEXT STEP →</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

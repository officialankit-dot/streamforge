import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock, ArrowRight, Play } from 'lucide-react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { CharacterBackdrop } from '@/components/ui/CharacterBackdrop';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        Alert.alert('Login Failed', error.message);
        setLoading(false);
        return;
      }

      router.replace('/(app)/home');
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'discord') => {
    try {
      setLoading(true);
      // OAuth logic here
      Alert.alert('Coming Soon', `${provider} authentication is being optimized.`);
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-transparent">
      <CharacterBackdrop 
        type="samurai" 
        message="Ready for another match, Legend?" 
      />
      
      <SafeAreaView className="flex-1" style={{ zIndex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Header Section */}
            <View className="items-center mt-12 mb-16">
              <View className="w-20 h-20 bg-dark-bg/50 rounded-3xl justify-center items-center mb-6 border border-white/5">
                <Play color="#fb2c36" size={40} fill="#fb2c36" />
              </View>
              <Text className="text-white text-5xl font-black text-center tracking-tighter leading-tight">
                Stream<Text className="text-liver-red">Forge</Text>
              </Text>
              <Text className="text-slate-400 text-lg font-medium text-center mt-2 px-4">
                Welcome back to the arena.
              </Text>
            </View>

            {/* Form Section */}
            <View className="w-full space-y-5">
              {/* Email Input */}
              <View className={`flex-row items-center bg-zinc-900/80 rounded-3xl px-6 h-16 border ${emailFocused ? 'border-liver-red' : 'border-transparent'}`}>
                <Mail color={emailFocused ? '#fb2c36' : '#64748b'} size={22} className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base"
                  placeholder="Email address"
                  placeholderTextColor="#64748b"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  editable={!loading}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Password Input */}
              <View className={`flex-row items-center bg-zinc-900/80 rounded-3xl px-6 h-16 border mt-4 ${passwordFocused ? 'border-liver-red' : 'border-transparent'}`}>
                <Lock color={passwordFocused ? '#fb2c36' : '#64748b'} size={22} className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base"
                  placeholder="Password"
                  placeholderTextColor="#64748b"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry
                  editable={!loading}
                />
              </View>

              {/* Login Button */}
              <TouchableOpacity
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.8}
                className="mt-4"
              >
                <LinearGradient
                  colors={['#fb2c36', '#b91c1c']}
                  className="h-16 rounded-3xl justify-center items-center shadow-lg shadow-liver-red/30"
                >
                  {loading ? (
                    <ActivityIndicator color="#ffffff" size="small" />
                  ) : (
                    <View className="flex-row items-center">
                      <Text className="text-white text-lg font-black tracking-wider uppercase">Sign In</Text>
                      <ArrowRight color="#fff" size={20} className="ml-2" />
                    </View>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center my-8">
                <View className="flex-1 h-[1px] bg-slate-800" />
                <Text className="text-slate-500 px-4 text-xs font-bold uppercase tracking-widest">or Join with</Text>
                <View className="flex-1 h-[1px] bg-slate-800" />
              </View>

              {/* Social Buttons */}
              <View className="flex-row justify-center space-x-6 items-center flex-wrap gap-4">
                <TouchableOpacity 
                  className="w-16 h-16 rounded-2xl bg-zinc-900 justify-center items-center border border-white/5"
                  onPress={() => handleOAuth('google')}
                  disabled={loading}
                >
                  <FontAwesome5 name="google" size={24} color="#ffffff" />
                </TouchableOpacity>
                <TouchableOpacity 
                  className="w-16 h-16 rounded-2xl bg-zinc-900 justify-center items-center border border-white/5"
                  onPress={() => handleOAuth('discord')}
                  disabled={loading}
                >
                  <FontAwesome5 name="discord" size={24} color="#ffffff" />
                </TouchableOpacity>
              </View>

              {/* Signup Link */}
              <View className="flex-row justify-center items-center pt-8 pb-12">
                <Text className="text-slate-400 text-sm font-medium">New recruit? </Text>
                <Link href="/(auth)/signup" asChild>
                  <TouchableOpacity>
                    <Text className="text-liver-red text-sm font-black underline">Create Account</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}


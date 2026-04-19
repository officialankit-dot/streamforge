import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
  Platform,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useStreaming } from '@/hooks/useStreaming';

const { width, height } = Dimensions.get('window');

const PLATFORMS = [
  { id: 'twitch', name: 'Twitch', icon: <FontAwesome5 name="twitch" color="#fff" size={18} />, color: '#9146FF' },
  { id: 'youtube', name: 'YouTube', icon: <FontAwesome5 name="youtube" color="#fff" size={18} />, color: '#FF0000' },
  { id: 'facebook', name: 'Facebook', icon: <FontAwesome5 name="facebook" color="#fff" size={18} />, color: '#1877F2' },
  { id: 'custom', name: 'Custom RTMP', icon: <Ionicons name="settings" color="#fff" size={18} />, color: '#fb2c36' },
];

export default function HomeScreen() {
  const { startStream, stopStream, isStreaming, isConnecting, platform: activePlatform } = useStreaming();

  const [streamTitle, setStreamTitle] = useState('');
  const [streamKey, setStreamKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('twitch');
  const [resolution, setResolution] = useState<'720p' | '1080p'>('720p');

  const handleStartStream = async () => {
    if (!streamKey) return;
    await startStream(selectedPlatform, streamKey, resolution);
  };

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <View style={StyleSheet.absoluteFill}>
        <Image 
          source={require('@/assets/images/bgmi.png')} 
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
        {/* Dark Vignette Overlay for Readability */}
        <LinearGradient
          colors={['rgba(5,5,5,0.7)', 'rgba(5,5,5,0.4)', '#050505']}
          locations={[0, 0.4, 0.9]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <SafeAreaView style={{ flex: 1, zIndex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={{ flex: 1 }}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <Text style={styles.headerTitle}>StreamForge</Text>
              <Text style={styles.headerSubtitle}>Broadcast Dashboard</Text>
            </View>

            {isStreaming ? (
              // ACTIVE STREAM VIEW
              <View style={styles.liveDashboard}>
                <View style={styles.liveIndicator}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveText}>YOU ARE LIVE</Text>
                </View>
                
                <Text style={styles.liveTimer}>00:00:00</Text>

                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Ionicons name="pulse" color="#fb2c36" size={24} />
                    <Text style={styles.statLabel}>Bitrate</Text>
                    <Text style={styles.statValue}>6000 Kbps</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Ionicons name="people" color="#fb2c36" size={24} />
                    <Text style={styles.statLabel}>Viewers</Text>
                    <Text style={styles.statValue}>128</Text>
                  </View>
                </View>

                <View style={styles.activeStreamInfo}>
                  <Text style={styles.activeTitle}>{streamTitle || 'Untitled Stream'}</Text>
                  <View style={styles.activePlatformBox}>
                    <Text style={styles.activePlatformText}>Streaming to {activePlatform?.toUpperCase()}</Text>
                  </View>
                </View>

                <TouchableOpacity 
                  style={styles.stopStreamBtn}
                  onPress={stopStream}
                >
                  <Text style={styles.stopText}>END STREAM</Text>
                </TouchableOpacity>
              </View>
            ) : (
              // SETUP VIEW
              <View style={styles.setupContainer}>
                
                {/* Platform Selection */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Platform</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.platformScroll}>
                    {PLATFORMS.map((p) => (
                      <TouchableOpacity 
                        key={p.id}
                        style={[
                          styles.platformBtn,
                          selectedPlatform === p.id && { borderColor: p.color, backgroundColor: `${p.color}30` }
                        ]}
                        onPress={() => setSelectedPlatform(p.id)}
                      >
                        {p.icon}
                        <Text style={[styles.platformText, selectedPlatform === p.id && { color: '#fff' }]}>
                          {p.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                {/* Quality Settings */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Stream Quality</Text>
                  <View style={styles.segmentControl}>
                    {(['720p', '1080p'] as const).map((res) => (
                      <TouchableOpacity
                        key={res}
                        style={[styles.segmentBtn, resolution === res && styles.segmentBtnActive]}
                        onPress={() => setResolution(res)}
                      >
                        <Text style={[styles.segmentText, resolution === res && styles.segmentTextActive]}>
                          {res}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Stream Title */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Stream Title</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="E.g., Road to Conqueror! 🏆"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={streamTitle}
                    onChangeText={setStreamTitle}
                    editable={!isConnecting}
                  />
                </View>

                {/* Stream Key */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Stream Key (Required)</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[styles.input, { paddingRight: 50 }]}
                      placeholder="Paste your key here"
                      placeholderTextColor="rgba(255,255,255,0.4)"
                      value={streamKey}
                      onChangeText={setStreamKey}
                      secureTextEntry={!showKey}
                      editable={!isConnecting}
                    />
                    <TouchableOpacity 
                      style={styles.eyeIcon} 
                      onPress={() => setShowKey(!showKey)}
                    >
                      {showKey ? <Ionicons name="eye-off" color="#94a3b8" size={20} /> : <Ionicons name="eye" color="#94a3b8" size={20} />}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Start Button */}
                <TouchableOpacity 
                  style={[styles.startBtn, (!streamKey || isConnecting) && { opacity: 0.5 }]}
                  disabled={!streamKey || isConnecting}
                  onPress={handleStartStream}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#fb2c36', '#b91c1c']}
                    style={styles.startBtnGradient}
                  >
                    {isConnecting ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <>
                        <Ionicons name="videocam" color="#fff" size={22} />
                        <Text style={styles.startBtnText}>START BROADCAST</Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 20 : 10,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fb2c36',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 4,
  },
  setupContainer: {
    backgroundColor: 'rgba(20, 20, 20, 0.6)',
    borderRadius: 30,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  platformScroll: {
    flexDirection: 'row',
    overflow: 'visible',
  },
  platformBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
    gap: 8,
  },
  platformText: {
    color: '#94a3b8',
    fontWeight: '700',
    fontSize: 14,
  },
  segmentControl: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 16,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  segmentBtnActive: {
    backgroundColor: 'rgba(251, 44, 54, 0.2)',
  },
  segmentText: {
    color: '#64748b',
    fontWeight: '800',
    fontSize: 14,
  },
  segmentTextActive: {
    color: '#fb2c36',
  },
  inputWrapper: {
    justifyContent: 'center',
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    padding: 4,
  },
  startBtn: {
    marginTop: 10,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  startBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 12,
  },
  startBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  liveDashboard: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 44, 54, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fb2c3650',
    marginBottom: 20,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fb2c36',
    marginRight: 8,
  },
  liveText: {
    color: '#fb2c36',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 2,
  },
  liveTimer: {
    color: '#fff',
    fontSize: 56,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontWeight: '900',
    marginBottom: 40,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(20, 20, 20, 0.6)',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 12,
    textTransform: 'uppercase',
  },
  statValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 4,
  },
  activeStreamInfo: {
    alignItems: 'center',
    marginBottom: 40,
  },
  activeTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 12,
  },
  activePlatformBox: {
    backgroundColor: '#fb2c36',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activePlatformText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  stopStreamBtn: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: 'rgba(251, 44, 54, 0.1)',
    borderWidth: 2,
    borderColor: '#fb2c36',
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  stopText: {
    color: '#fb2c36',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1,
  },
});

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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ArrowLeft, 
  Gamepad2, 
  User, 
  ChevronRight, 
  Video, 
  Info,
  Volume2,
  Mic,
  Plus,
  Tv,
  Globe,
  Settings,
  Eye,
  EyeOff,
  Activity
} from 'lucide-react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useStreaming } from '@/hooks/useStreaming';
import { useRecording } from '@/hooks/useRecording';
import { usePermissions } from '@/hooks/usePermissions';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const { startStream, stopStream, isStreaming, isConnecting, platform: activePlatform, error: streamError } = useStreaming();
  const { startRecording, stopRecording, isRecording, error: recordError } = useRecording();
  const { checkAndRequestAll } = usePermissions();

  const [streamMode, setStreamMode] = useState<'selection' | 'setup'>('selection');
  const [selectedMode, setSelectedMode] = useState<'games' | 'irl' | null>(null);
  const [streamTitle, setStreamTitle] = useState('');
  const [streamKey, setStreamKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('twitch');
  const [resolution, setResolution] = useState<'720p' | '1080p'>('720p');

  const handleModeSelect = (mode: 'games' | 'irl') => {
    setSelectedMode(mode);
    setStreamMode('setup');
  };

  const handleStartAction = async () => {
    // 1. Permission Check
    const hasPermissions = await checkAndRequestAll();
    if (!hasPermissions) return;

    if (selectedMode === 'games') {
      if (!streamKey) return;
      await startStream(selectedPlatform, streamKey, resolution);
    } else if (selectedMode === 'irl') {
      // IRL mode could be recording or streaming, for now let's treat it as record/stream hybrid
      // based on the user's preference for "shorts"
      if (!isRecording) {
        await startRecording(resolution === '1080p' ? '1080p' : '720p');
      } else {
        await stopRecording();
      }
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => streamMode === 'setup' ? setStreamMode('selection') : router.back()}
          style={styles.backBtn}
        >
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Go Live</Text>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        style={{ flex: 1 }}
        contentContainerStyle={[styles.scrollContent, { flexGrow: 1, paddingBottom: 120 }]}
      >
        {isStreaming ? (
          <View style={styles.liveDashboard}>
            <View style={styles.liveHeader}>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
              <Text style={styles.liveTimer}>00:12:45</Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Activity color="#fb2c36" size={20} />
                <Text style={styles.statLabel}>Bitrate</Text>
                <Text style={styles.statValue}>4.5 Mbps</Text>
              </View>
              <View style={styles.statCard}>
                <User color="#fb2c36" size={20} />
                <Text style={styles.statLabel}>Viewers</Text>
                <Text style={styles.statValue}>128</Text>
              </View>
            </View>

            <View style={styles.activeStreamInfo}>
              <Text style={styles.activeTitle}>{streamTitle || 'Gamer Session'}</Text>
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
        ) : streamMode === 'selection' ? (
          <View style={styles.selectionView}>
            {/* Illustration */}
            <View style={styles.illustrationContainer}>
              <View style={[styles.illusCard, styles.illusCard3]} />
              <View style={[styles.illusCard, styles.illusCard2]} />
              <View style={[styles.illusCard, styles.illusCard1]}>
                <View style={styles.illusIconBox}>
                  <Video color="#7c3aed" size={48} fill="#7c3aed" />
                </View>
                <View style={styles.illusPlayBtn}>
                  <View style={styles.playArrow} />
                </View>
              </View>
            </View>

            <Text style={styles.title}>Go Live Now!</Text>
            <Text style={styles.description}>
              Always remember to follow <Text style={styles.linkText}>Streamo Community Guidelines</Text>: 
              illegal activities, violence, harassment, hate speech, gore, sex, and nudity are inappropriate.
            </Text>

            <View style={styles.selectionCards}>
              <TouchableOpacity 
                style={styles.modeCard}
                onPress={() => handleModeSelect('games')}
              >
                <View style={[styles.modeIconWrapper, { backgroundColor: 'rgba(124, 58, 237, 0.1)' }]}>
                  <Gamepad2 color="#7c3aed" size={32} />
                </View>
                <View style={styles.modeInfo}>
                  <Text style={styles.modeTitle}>Stream Games</Text>
                  <Text style={styles.modeSubtitle}>Play & stream from your mobile devices</Text>
                </View>
                <ChevronRight color="#475569" size={24} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.modeCard}
                onPress={() => handleModeSelect('irl')}
              >
                <View style={[styles.modeIconWrapper, { backgroundColor: 'rgba(6, 182, 212, 0.1)' }]}>
                  <User color="#06b6d4" size={32} fill="#06b6d4" />
                </View>
                <View style={styles.modeInfo}>
                  <Text style={styles.modeTitle}>Stream IRL</Text>
                  <Text style={styles.modeSubtitle}>Broadcast your life wherever you are</Text>
                </View>
                <ChevronRight color="#475569" size={24} />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.setupView}>
             <View style={styles.infoSection}>
              <Text style={styles.sectionTitle}>Stream Setup</Text>

              {/* Platform Selector */}
              <View style={styles.setupGroup}>
                <Text style={styles.groupLabel}>Select Platform</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false} 
                  contentContainerStyle={styles.platformList}
                >
                  {[
                    { id: 'twitch', icon: <FontAwesome5 name="twitch" color="#fff" size={20} />, color: '#9146FF' },
                    { id: 'youtube', icon: <FontAwesome5 name="youtube" color="#fff" size={20} />, color: '#FF0000' },
                    { id: 'facebook', icon: <FontAwesome5 name="facebook" color="#fff" size={20} />, color: '#1877F2' },
                    { id: 'custom', icon: <Settings color="#fff" size={20} />, color: '#fb2c36' }
                  ].map((p) => (
                    <TouchableOpacity 
                      key={p.id} 
                      style={[
                        styles.platformBtn, 
                        selectedPlatform === p.id && { borderColor: p.color, backgroundColor: `${p.color}20` }
                      ]}
                      onPress={() => setSelectedPlatform(p.id)}
                    >
                      {p.icon}
                      <Text style={[styles.platformBtnText, selectedPlatform === p.id && { color: '#fff' }]}>
                        {p.id.charAt(0).toUpperCase() + p.id.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Resolution Selector */}
              <View style={styles.setupGroup}>
                <Text style={styles.groupLabel}>Resolution</Text>
                <View style={styles.resolutionStack}>
                  {(['720p', '1080p'] as const).map((r) => (
                    <TouchableOpacity 
                      key={r}
                      style={[styles.resBtn, resolution === r && styles.resBtnActive]}
                      onPress={() => setResolution(r)}
                    >
                      <Text style={[styles.resText, resolution === r && styles.resTextActive]}>{r}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Inputs */}
              <View style={styles.inputStack}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Stream Title</Text>
                  <TextInput
                    style={styles.glassInput}
                    value={streamTitle}
                    onChangeText={setStreamTitle}
                    placeholder="Enter a legendary title..."
                    placeholderTextColor="rgba(255, 255, 255, 0.3)"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Stream Key</Text>
                  <View style={styles.keyContainer}>
                    <TextInput
                      style={[styles.glassInput, { flex: 1, paddingRight: 60 }]}
                      value={streamKey}
                      onChangeText={setStreamKey}
                      placeholder="Paste your key here..."
                      placeholderTextColor="rgba(255, 255, 255, 0.3)"
                      secureTextEntry={!showKey}
                    />
                    <TouchableOpacity 
                      style={styles.eyeBtn}
                      onPress={() => setShowKey(!showKey)}
                    >
                      {showKey ? <EyeOff color="#64748b" size={20} /> : <Eye color="#64748b" size={20} />}
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <TouchableOpacity 
                style={[styles.startStreamBtn, (!streamKey || isConnecting) && { opacity: 0.5 }]}
                onPress={handleStartAction}
                disabled={!streamKey || isConnecting}
              >
                <LinearGradient
                  colors={['#fb2c36', '#b91c1c']}
                  style={styles.startStreamBtnInner}
                >
                  {isConnecting ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.goLiveText}>GO LIVE</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  selectionView: {
    alignItems: 'center',
    paddingTop: 20,
  },
  illustrationContainer: {
    height: 220,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  illusCard: {
    position: 'absolute',
    width: 220,
    height: 160,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  illusCard3: {
    transform: [{ translateX: -40 }, { translateY: -20 }, { rotate: '-5deg' }],
  },
  illusCard2: {
    transform: [{ translateX: -20 }, { translateY: -10 }, { rotate: '-2deg' }],
  },
  illusCard1: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    zIndex: 3,
  },
  illusIconBox: {
    width: 100,
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(124, 58, 237, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  illusPlayBtn: {
    position: 'absolute',
    bottom: -15,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 4,
  },
  playArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 12,
    borderRightWidth: 0,
    borderBottomWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: '#fff',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  linkText: {
    color: '#fb2c36',
    fontWeight: '700',
  },
  selectionCards: {
    width: '100%',
    gap: 20,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  modeIconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  modeInfo: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 4,
  },
  modeSubtitle: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
  },
  setupView: {
    paddingTop: 10,
  },
  infoSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 24,
  },
  inputStack: {
    gap: 16,
    marginBottom: 40,
  },
  glassInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 18,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  startStreamBtn: {
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  startStreamBtnInner: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goLiveText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 17,
    letterSpacing: 1,
  },
  setupGroup: {
    marginBottom: 24,
  },
  groupLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  platformList: {
    gap: 12,
  },
  platformBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    gap: 10,
  },
  platformBtnText: {
    color: '#64748b',
    fontWeight: '700',
    fontSize: 14,
  },
  resolutionStack: {
    flexDirection: 'row',
    gap: 12,
  },
  resBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  resBtnActive: {
    borderColor: '#fb2c36',
    backgroundColor: 'rgba(251, 44, 54, 0.1)',
  },
  resText: {
    color: '#64748b',
    fontWeight: '800',
  },
  resTextActive: {
    color: '#fff',
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748b',
    marginLeft: 4,
  },
  keyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeBtn: {
    position: 'absolute',
    right: 16,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveDashboard: {
    flex: 1,
    paddingTop: 40,
    alignItems: 'center',
  },
  liveHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 44, 54, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fb2c3633',
    marginBottom: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fb2c36',
    marginRight: 6,
  },
  liveText: {
    color: '#fb2c36',
    fontWeight: '900',
    fontSize: 12,
    letterSpacing: 1,
  },
  liveTimer: {
    color: '#fff',
    fontSize: 48,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontWeight: '900',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 40,
  },
  statCard: {
    width: (width - 68) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
  },
  statLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
    textTransform: 'uppercase',
  },
  statValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 4,
  },
  activeStreamInfo: {
    alignItems: 'center',
    marginBottom: 60,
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
    fontSize: 13,
  },
  stopStreamBtn: {
    width: '100%',
    backgroundColor: 'rgba(251, 44, 54, 0.1)',
    borderWidth: 2,
    borderColor: '#fb2c36',
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: 'center',
  },
  stopText: {
    color: '#fb2c36',
    fontWeight: '900',
    fontSize: 17,
    letterSpacing: 1,
  },
});






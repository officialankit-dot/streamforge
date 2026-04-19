import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, Save, LogOut, ChevronLeft } from 'lucide-react-native';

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
    backgroundColor: 'transparent',
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 40,
  },
  avatarCenter: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: -40,
  },
  avatarRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  avatarInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#111',
    borderWidth: 3,
    borderColor: '#050505',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    color: '#fff',
    fontWeight: '900',
  },
  uploadBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fb2c36',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#050505',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#fb2c36',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 24,
  },
  inputFocused: {
    borderColor: '#fb2c36',
    backgroundColor: 'rgba(251, 44, 54, 0.05)',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  catButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  catButtonActive: {
    backgroundColor: 'transparent',
    borderColor: '#fb2c36',
  },
  catText: {
    color: '#94a3b8',
    fontWeight: '600',
    fontSize: 14,
  },
  catTextActive: {
    color: '#ffffff',
    fontWeight: '800',
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  platformIconWrap: {
    padding: 16,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 255, 255, 0.05)',
  },
  platformInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 16,
  },
  saveBtn: {
    marginTop: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  saveBtnInner: {
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logoutBtn: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default function ProfileEditScreen() {
  const { user, profile } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [selectedCategory, setSelectedCategory] = useState(profile?.category || '');
  const [platformLinks, setPlatformLinks] = useState<Record<string, string>>(() => {
    const links: Record<string, string> = { youtube: '', twitch: '', instagram: '', facebook: '' };
    profile?.platform_links?.forEach((link) => { links[link.platform] = link.url; });
    return links;
  });
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');
  const [loading, setLoading] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [bioFocused, setBioFocused] = useState(false);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        uploadImage(result.assets[0].uri);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const uploadImage = async (imageUri: string) => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const fileName = `${user.id}-${Date.now()}.jpg`;
      const formData = new FormData();
      formData.append('file', { uri: imageUri, name: fileName, type: 'image/jpeg' } as any);

      const { data, error } = await supabase.storage.from('avatars').upload(fileName, formData);
      if (!error) {
        const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
        setAvatarUrl(publicUrl);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to upload image');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const links = Object.entries(platformLinks)
        .filter(([, url]) => url.trim())
        .map(([platform, url]) => ({ platform, url }));

      const { error } = await supabase.from('profiles').update({
        display_name: displayName || null,
        bio: bio || null,
        category: selectedCategory,
        platform_links: links,
        avatar_url: avatarUrl || null,
      }).eq('id', user.id);

      if (error) throw error;
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#fb2c36', '#800000', '#050505']} locations={[0, 0.4, 1]} style={styles.headerGradient}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft color="#fff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <View style={{ width: 40 }} />
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.avatarCenter}>
            <TouchableOpacity onPress={pickImage} disabled={loading}>
              <LinearGradient colors={['#fb2c36', '#800000']} style={styles.avatarRing}>
                <View style={styles.avatarInner}>
                  {avatarUrl ? (
                    <Image source={{ uri: avatarUrl }} style={{ width: '100%', height: '100%' }} />
                  ) : (
                    <Text style={styles.avatarText}>{profile?.username?.charAt(0).toUpperCase() || '👤'}</Text>
                  )}
                  {loading && <ActivityIndicator style={StyleSheet.absoluteFill} color="#fb2c36" />}
                </View>
              </LinearGradient>
              <View style={styles.uploadBadge}>
                <Camera color="#fff" size={16} />
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Display Name</Text>
          <TextInput
            style={[styles.input, nameFocused && styles.inputFocused]}
            placeholder="Creator Name"
            placeholderTextColor="#475569"
            value={displayName}
            onChangeText={setDisplayName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
          />

          <Text style={styles.sectionTitle}>Bio</Text>
          <TextInput
            style={[styles.input, bioFocused && styles.inputFocused, { minHeight: 120, paddingTop: 16 }]}
            placeholder="Tell your story..."
            placeholderTextColor="#475569"
            value={bio}
            onChangeText={setBio}
            onFocus={() => setBioFocused(true)}
            onBlur={() => setBioFocused(false)}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.toLowerCase();
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat.toLowerCase())}
                  style={active ? { borderRadius: 20, overflow: 'hidden' } : styles.catButton}
                >
                  {active ? (
                    <LinearGradient colors={['#fb2c36', '#b91c1c']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ paddingHorizontal: 20, paddingVertical: 12 }}>
                      <Text style={styles.catTextActive}>{cat}</Text>
                    </LinearGradient>
                  ) : (
                    <Text style={styles.catText}>{cat}</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Social Links</Text>
          {PLATFORMS.map((p) => (
            <View key={p.id} style={styles.platformRow}>
              <View style={styles.platformIconWrap}><Text style={{ fontSize: 20 }}>{p.icon}</Text></View>
              <TextInput
                style={styles.platformInput}
                placeholder={p.placeholder}
                placeholderTextColor="#475569"
                value={platformLinks[p.id]}
                onChangeText={(t) => setPlatformLinks(pr => ({ ...pr, [p.id]: t }))}
                autoCapitalize="none"
              />
            </View>
          ))}

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
            <LinearGradient colors={['#fb2c36', '#b91c1c']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.saveBtnInner}>
              {loading ? <ActivityIndicator color="#fff" /> : <><Save color="#fff" size={20} /><Text style={styles.saveBtnText}>SAVE PROFILE</Text></>}
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutBtn} onPress={async () => { await supabase.auth.signOut(); router.replace('/(auth)/login'); }}>
            <LogOut color="#ef4444" size={20} />
            <Text style={styles.logoutText}>Log Out Account</Text>
          </TouchableOpacity>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </View>
  );
}

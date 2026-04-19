import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Search, X, Mic, History, Smile, ArrowLeft, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface Creator {
  id: string;
  username: string;
  display_name?: string;
  category: string;
  avatar_url?: string;
  bio?: string;
}

const INITIAL_SUGGESTIONS = [
  'Grand Theft Auto V',
  'Valorant',
  'Genshin Impact',
  'Overwatch 2',
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    gap: 16,
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  searchBarFocused: {
    borderColor: '#fb2c36',
    backgroundColor: 'rgba(251, 44, 54, 0.05)',
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '500',
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
    marginTop: 12,
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  recentText: {
    flex: 1,
    color: '#94a3b8',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 12,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 60,
  },
  sadFaceWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(251, 44, 54, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  sadFace: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fb2c36',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 12,
  },
  notFoundSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
  },
  creatorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 16,
  },
  creatorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#111',
    borderWidth: 2,
    borderColor: '#fb2c36',
  },
  creatorInfo: {
    flex: 1,
  },
  creatorName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  creatorCategory: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default function DiscoverScreen() {
  const [searchText, setSearchText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [loading, setLoading] = useState(true);
  const [suggestedCreators, setSuggestedCreators] = useState<Creator[]>([]);

  useEffect(() => {
    fetchCreators();
  }, []);

  useEffect(() => {
    if (searchText.trim()) {
      const filtered = creators.filter(
        (c) =>
          c.username.toLowerCase().includes(searchText.toLowerCase()) ||
          c.display_name?.toLowerCase().includes(searchText.toLowerCase()) ||
          c.category?.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredCreators(filtered);
    } else {
      setFilteredCreators([]);
    }
  }, [searchText, creators]);

  const addToHistory = (term: string) => {
    if (!term.trim()) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item.toLowerCase() !== term.toLowerCase());
      return [term, ...filtered].slice(0, 10);
    });
  };

  const removeHistoryItem = (term: string) => {
    setRecentSearches(prev => prev.filter(item => item !== term));
  };

  const clearHistory = () => {
    setRecentSearches([]);
  };

  const handleCreatorPress = (creator: Creator) => {
    if (searchText.trim()) {
      addToHistory(searchText.trim());
    }
    router.push(`/(app)/creator/${creator.id}`);
  };

  const handleHistoryPress = (term: string) => {
    setSearchText(term);
    setIsFocused(false);
  };

  const fetchCreators = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_onboarded', true);

      if (!error && data) {
        setCreators(data as Creator[]);
        // Take a few for suggestions
        setSuggestedCreators(data.slice(0, 3) as Creator[]);
      }
    } catch (err) {
      console.error('Error fetching creators:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      
      {/* Search Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={[styles.searchBarContainer, isFocused && styles.searchBarFocused]}>
          <Search color={isFocused ? '#7c3aed' : '#64748b'} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search creators..."
            placeholderTextColor="#64748b"
            value={searchText}
            onChangeText={setSearchText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <Mic color="#fb2c36" size={20} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {!searchText ? (
          <View>
            {recentSearches.length > 0 && (
              <View>
                <View style={styles.recentHeader}>
                  <Text style={styles.recentTitle}>Recent Search</Text>
                  <TouchableOpacity onPress={clearHistory}>
                    <Text style={{ color: '#fb2c36', fontWeight: '700' }}>Clear</Text>
                  </TouchableOpacity>
                </View>
                {recentSearches.map((item) => (
                  <TouchableOpacity 
                    key={item} 
                    style={styles.recentItem}
                    onPress={() => handleHistoryPress(item)}
                  >
                    <History color="#475569" size={20} />
                    <Text style={styles.recentText}>{item}</Text>
                    <TouchableOpacity onPress={() => removeHistoryItem(item)}>
                      <X color="#475569" size={18} />
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Suggested Section */}
            <View style={{ marginTop: 24 }}>
              <View style={styles.recentHeader}>
                <Text style={styles.recentTitle}>Suggested Creators</Text>
              </View>
              {suggestedCreators.map((item) => (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.creatorCard}
                  onPress={() => handleCreatorPress(item)}
                >
                  <Image 
                    source={{ uri: item.avatar_url || 'https://i.pravatar.cc/150' }} 
                    style={styles.creatorAvatar} 
                  />
                  <View style={styles.creatorInfo}>
                    <Text style={styles.creatorName}>{item.display_name || item.username}</Text>
                    <Text style={styles.creatorCategory}>{item.category}</Text>
                  </View>
                  <ChevronRight color="#475569" size={20} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : filteredCreators.length > 0 ? (
          <View>
            {filteredCreators.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.creatorCard}
                onPress={() => handleCreatorPress(item)}
              >
                <Image 
                  source={{ uri: item.avatar_url || 'https://i.pravatar.cc/150' }} 
                  style={styles.creatorAvatar} 
                />
                <View style={styles.creatorInfo}>
                  <Text style={styles.creatorName}>{item.display_name || item.username}</Text>
                  <Text style={styles.creatorCategory}>{item.category}</Text>
                </View>
                <ChevronRight color="#475569" size={20} />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.notFoundContainer}>
            <View style={styles.sadFaceWrapper}>
              <View style={styles.sadFace}>
                <Smile color="#fff" size={40} style={{ transform: [{ rotate: '180deg' }] }} />
              </View>
            </View>
            <Text style={styles.notFoundTitle}>Not Found</Text>
            <Text style={styles.notFoundSubtitle}>
              Sorry, the keyword you entered cannot be{'\n'}found, please check again or search with{'\n'}another keyword.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

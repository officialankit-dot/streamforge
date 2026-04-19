import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Dimensions, Text, TouchableOpacity, Image } from 'react-native';
import { Play, Flame, Info, ChevronRight, Clock, Eye } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 64) / 2;

interface Video {
  id: string;
  thumbnail: string;
  title: string;
  views: string;
  duration: string;
}

const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop',
    title: 'VALORANT: INSANE ACE!',
    views: '12.4K',
    duration: '10:24',
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop',
    title: 'Building a Streaming App',
    views: '5.1K',
    duration: '45:12',
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1552824236-ad57994f39fb?q=80&w=400&auto=format&fit=crop',
    title: 'Elden Ring DLC Hype',
    views: '8.9K',
    duration: '12:05',
  },
];

const TABS = [
  { id: 'videos', name: 'Videos', icon: Play },
  { id: 'clips', name: 'Clips', icon: Flame },
  { id: 'about', name: 'About', icon: Info },
];

export function ClipsGrid() {
  const [activeTab, setActiveTab] = useState('videos');

  const renderVideoItem = ({ item }: { item: Video }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.thumbnailWrapper}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <View style={styles.durationBadge}>
          <Text style={styles.badgeText}>{item.duration}</Text>
        </View>
        <View style={styles.viewsBadge}>
          <Eye color="#fff" size={10} />
          <Text style={styles.badgeText}>{item.views}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.videoTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.videoMeta}>2 days ago</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabsWrapper}>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[styles.tab, isActive && styles.tabActive]}
            >
              <Icon color={isActive ? '#7c3aed' : '#64748b'} size={20} />
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                {tab.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Grid */}
      <View style={styles.content}>
        {activeTab === 'videos' ? (
          <FlatList
            data={MOCK_VIDEOS}
            renderItem={renderVideoItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No {activeTab} yet.</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabsWrapper: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#7c3aed',
  },
  tabText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '800',
  },
  tabTextActive: {
    color: '#fff',
  },
  content: {
    paddingHorizontal: 24,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: ITEM_WIDTH,
  },
  thumbnailWrapper: {
    width: '100%',
    height: ITEM_WIDTH * 0.7,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  viewsBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '900',
  },
  cardContent: {
    marginTop: 8,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  videoMeta: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#475569',
    fontSize: 15,
    fontWeight: '600',
  },
});


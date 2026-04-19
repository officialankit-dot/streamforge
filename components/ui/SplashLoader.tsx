import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const GAME_POSTS = [
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg',
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1659040/header.jpg',
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/header.jpg',
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg',
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg',
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg',
];

export function SplashLoader({ onComplete }: { onComplete: () => void }) {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start(() => onComplete());
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.gridContainer}>
        {/* Angled Grid of Game Posters */}
        <View style={styles.gridRow}>
          <Image source={{ uri: GAME_POSTS[0] }} style={[styles.poster, styles.angledPosterL]} />
          <Image source={{ uri: GAME_POSTS[1] }} style={[styles.poster, styles.angledPosterR]} />
        </View>
        <View style={[styles.gridRow, { marginTop: -40 }]}>
          <Image source={{ uri: GAME_POSTS[2] }} style={[styles.poster, styles.angledPosterL]} />
          <Image source={{ uri: GAME_POSTS[3] }} style={[styles.poster, styles.angledPosterR]} />
        </View>
        <View style={[styles.gridRow, { marginTop: -40 }]}>
          <Image source={{ uri: GAME_POSTS[4] }} style={[styles.poster, styles.angledPosterL]} />
          <Image source={{ uri: GAME_POSTS[5] }} style={[styles.poster, styles.angledPosterR]} />
        </View>
      </View>

      <LinearGradient
        colors={['transparent', 'rgba(5, 5, 5, 0.8)', '#050505']}
        style={styles.bottomOverlay}
      >
        <View style={styles.content}>
          <Text style={styles.logoText}>
            Liver<Text style={{ color: '#fb2c36' }}>.io</Text>
          </Text>
          <Text style={styles.tagline}>
            Stream, watch other gamers streams and play games in one app
          </Text>
          <View style={styles.startBtn}>
            <LinearGradient
              colors={['#fb2c36', '#b91c1c']}
              style={styles.btnInner}
            >
              <Text style={styles.btnText}>Start</Text>
            </LinearGradient>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#050505',
    zIndex: 9999,
  },
  gridContainer: {
    paddingTop: 60,
    alignItems: 'center',
    transform: [{ rotate: '-10deg' }, { scale: 1.2 }],
  },
  gridRow: {
    flexDirection: 'row',
    gap: 20,
  },
  poster: {
    width: width * 0.45,
    height: 240,
    borderRadius: 20,
    backgroundColor: '#111',
  },
  angledPosterL: {
    transform: [{ translateY: 20 }],
  },
  angledPosterR: {
    transform: [{ translateY: -20 }],
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    justifyContent: 'flex-end',
    paddingBottom: 60,
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 16,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    lineHeight: 24,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '600',
  },
  startBtn: {
    width: '100%',
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
  },
  btnInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
});

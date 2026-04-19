import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
  TouchableOpacity,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const GAME_POSTS = [
  require('../../assets/images/cyberpunk.png'),
  require('../../assets/images/fantasy.png'),
  require('../../assets/images/racing.png'),
  require('../../assets/images/tactical.png'),
  require('../../assets/images/bgmi.png'),
  require('../../assets/images/samurai.png'),
  require('../../assets/images/mage.png'),
];

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  const scrollAnim1 = useRef(new Animated.Value(0)).current;
  const scrollAnim2 = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in content
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Continuous scrolling animation for the grid
    const createScrollLoop = (anim: Animated.Value, duration: number) => {
      return Animated.loop(
        Animated.timing(anim, {
          toValue: -height,
          duration: duration,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
    };

    createScrollLoop(scrollAnim1, 20000).start();
    createScrollLoop(scrollAnim2, 25000).start();
  }, []);

  const renderGridColumn = (anim: Animated.Value, offset: number) => {
    return (
      <Animated.View 
        style={[
          styles.gridColumn, 
          { transform: [{ translateY: anim }] }
        ]}
      >
        {[...GAME_POSTS, ...GAME_POSTS].filter(Boolean).map((asset, i) => (
          <Image key={i} source={asset} style={styles.poster} />
        ))}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>
        <View style={styles.gridOverlay} />
        <View style={styles.columnsWrapper}>
          {renderGridColumn(scrollAnim1, 0)}
          {renderGridColumn(scrollAnim2, -100)}
        </View>
      </View>

      <LinearGradient
        colors={['transparent', 'rgba(5, 5, 5, 0.9)', '#050505']}
        style={styles.bottomOverlay}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <Text 
            style={styles.logoText}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Stream<Text style={{ color: '#fb2c36' }}>Forge</Text>
          </Text>
          <Text style={styles.tagline}>
            Stream, watch other gamers streams and play games in one app
          </Text>
          
          <TouchableOpacity 
            style={styles.startBtn}
            onPress={onStart}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#fb2c36', '#b91c1c']}
              style={styles.btnInner}
            >
              <Text style={styles.btnText}>Start</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#050505',
    zIndex: 9999,
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    transform: [{ rotate: '-12deg' }, { scale: 1.3 }],
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 5, 5, 0.4)',
    zIndex: 10,
  },
  columnsWrapper: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 16,
  },
  gridColumn: {
    gap: 16,
  },
  poster: {
    width: width * 0.45,
    height: 280,
    borderRadius: 24,
    backgroundColor: '#111',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
    justifyContent: 'flex-end',
    paddingBottom: 70,
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 16,
    letterSpacing: -1.5,
    textAlign: 'center',
    width: '100%',
  },
  tagline: {
    fontSize: 16,
    lineHeight: 24,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 48,
    fontWeight: '600',
    paddingHorizontal: 10,
  },
  startBtn: {
    width: '100%',
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#fb2c36',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  btnInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
});

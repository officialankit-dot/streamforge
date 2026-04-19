import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const GAME_POSTS = [
  require('../../assets/images/cyberpunk.png'),
  require('../../assets/images/fantasy.png'),
  require('../../assets/images/racing.png'),
  require('../../assets/images/tactical.png'),
];

interface PosterGridProps {
  overlayOpacity?: number;
}

export function PosterGrid({ overlayOpacity = 0.6 }: PosterGridProps) {
  const scrollAnim1 = useRef(new Animated.Value(0)).current;
  const scrollAnim2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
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

  const renderGridColumn = (anim: Animated.Value) => {
    return (
      <Animated.View 
        style={[
          styles.gridColumn, 
          { transform: [{ translateY: anim }] }
        ]}
      >
        {[...GAME_POSTS, ...GAME_POSTS, ...GAME_POSTS].map((asset, i) => (
          <Image key={i} source={asset} style={styles.poster} />
        ))}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>
        <View style={[styles.gridOverlay, { backgroundColor: `rgba(5, 5, 5, ${overlayOpacity})` }]} />
        <View style={styles.columnsWrapper}>
          {renderGridColumn(scrollAnim1)}
          {renderGridColumn(scrollAnim2)}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#050505',
    overflow: 'hidden',
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    transform: [{ rotate: '-12deg' }, { scale: 1.4 }],
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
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
});

import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface CharacterBackdropProps {
  type: 'samurai' | 'mage';
  message: string;
}

export function CharacterBackdrop({ type, message }: CharacterBackdropProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const bubbleFade = useRef(new Animated.Value(0)).current;

  const characterImage = type === 'samurai' 
    ? require('../../assets/images/samurai.png')
    : require('../../assets/images/mage.png');

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0.6, // Semi-transparent for backdrop feel
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(bubbleFade, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Background vignetting */}
      <View style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={['rgba(5, 5, 5, 0.4)', '#050505']}
          style={styles.gradient}
        />
        <LinearGradient
          colors={['#050505', 'transparent', 'transparent', '#050505']}
          locations={[0, 0.3, 0.7, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>
      
      <Animated.View 
        style={[
          styles.characterContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: 1.2 }],
          }
        ]}
      >
        <Image 
          source={characterImage} 
          style={styles.character} 
          resizeMode="contain"
        />
      </Animated.View>

      {/* Repositioned Message Bubble */}
      <Animated.View 
        style={[
          styles.messageBubble,
          {
            opacity: bubbleFade,
            transform: [{ translateY: slideAnim }],
          }
        ]}
      >
        <LinearGradient
          colors={['rgba(251, 44, 54, 0.9)', 'rgba(185, 28, 28, 0.9)']}
          style={styles.bubbleGradient}
        >
          <Text style={styles.messageText}>{message}</Text>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    alignItems: 'center',
    // Removed all zIndex so `pointerEvents="none"` works properly and it doesn't pop over the form on Android
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  characterContainer: {
    width: width,
    height: height,
    position: 'absolute',
    bottom: -height * 0.1,
  },
  character: {
    width: '100%',
    height: '100%',
  },
  messageBubble: {
    position: 'absolute',
    bottom: 40, // Move to the bottom so it doesn't cover top header/logo
    alignSelf: 'center',
    maxWidth: width * 0.8,
  },
  bubbleGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  messageText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});

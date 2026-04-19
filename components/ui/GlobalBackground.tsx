import React from 'react';
import { View, ImageBackground, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GlobalBackgroundProps {
  children: React.ReactNode;
  showPattern?: boolean;
}

export function GlobalBackground({ children, showPattern = true }: GlobalBackgroundProps) {
  return (
    <View style={styles.container}>
      {/* Pattern Layer - Premium Gold Honeycomb */}
      <ImageBackground
        source={require('../../assets/images/honeycomb_pattern.png')}
        style={styles.imageBackground}
        imageStyle={{ 
          resizeMode: 'repeat', 
          opacity: showPattern ? 0.35 : 0 
        }}
      >
        {/* Unified Dark Aesthetic Gradient */}
        <LinearGradient
          colors={['rgba(3, 3, 3, 0.4)', 'rgba(3, 3, 3, 0.8)', '#030303']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.overlay}>
          {children}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030303',
  },
  imageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
});

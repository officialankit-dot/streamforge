import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useStreaming } from '@/hooks/useStreaming';
import { useRecording } from '@/hooks/useRecording';
import { Radio, Monitor, StopCircle } from 'lucide-react-native';

export function FloatingStatus() {
  const { isStreaming, platform, stopStream } = useStreaming();
  const { isRecording, stopRecording } = useRecording();
  
  const slideAnim = useRef(new Animated.Value(-100)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const isActive = isStreaming || isRecording;

  useEffect(() => {
    if (isActive) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        friction: 8,
        tension: 40,
      }).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.4,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isActive]);

  const handleStop = () => {
    if (isStreaming) stopStream();
    if (isRecording) stopRecording();
  };

  if (!isActive && (slideAnim as any)._value === -100) return null;

  return (
    <Animated.View 
      style={{ 
        transform: [{ translateY: slideAnim }],
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        left: 20,
        right: 20,
        zIndex: 99999,
      }}
    >
        <View className="bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <View className="flex-row items-center justify-between px-5 py-3">
          <View className="flex-row items-center">
            <Animated.View style={{ opacity: pulseAnim }}>
              <View className="w-2.5 h-2.5 rounded-full bg-liver-red mr-3" />
            </Animated.View>
            <View>
              <Text className="text-white text-xs font-black uppercase tracking-widest">
                {isStreaming ? `LIVE ON ${platform?.toUpperCase()}` : 'RECORDING SCREEN'}
              </Text>
              <Text className="text-slate-400 text-[10px] font-bold">
                {isStreaming ? 'Broadcasting your stream' : 'Saving to local storage'}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={handleStop}
            className="bg-liver-red/20 px-3 py-1.5 rounded-lg border border-liver-red/30"
          >
            <View className="flex-row items-center">
              <StopCircle color="#fb2c36" size={14} className="mr-1.5" />
              <Text className="text-liver-red text-[10px] font-black uppercase">Stop</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

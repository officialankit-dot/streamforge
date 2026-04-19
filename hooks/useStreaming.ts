import { useState, useCallback, useRef, useEffect } from 'react';
import { Alert, NativeModules, NativeEventEmitter } from 'react-native';

const { ScreenCaptureModule } = NativeModules;
const eventEmitter = new NativeEventEmitter(ScreenCaptureModule);

interface StreamingState {
  isStreaming: boolean;
  isConnecting: boolean;
  platform: string | null;
  error: string | null;
  streamUrl: string | null;
}

const RTMP_URLS: Record<string, string> = {
  youtube: 'rtmp://a.rtmp.youtube.com/live2/',
  twitch: 'rtmp://live.twitch.tv/app/',
  instagram: 'rtmps://live-upload.instagram.com:443/rtmp/',
  facebook: 'rtmps://live-api-s.facebook.com:443/rtmp/',
};

export function useStreaming() {
  const [state, setState] = useState<StreamingState>({
    isStreaming: false,
    isConnecting: false,
    platform: null,
    error: null,
    streamUrl: null,
  });

  const lastBitrate = useRef<number>(0);

  useEffect(() => {
    const stateSub = eventEmitter.addListener('onStreamStateChanged', (newState: string) => {
      if (newState === 'CONNECTED' || newState === 'STREAMING') {
        setState(prev => ({ ...prev, isStreaming: true, isConnecting: false, error: null }));
      } else if (newState === 'DISCONNECTED') {
        setState(prev => ({ ...prev, isStreaming: false, isConnecting: false }));
      }
    });

    const errorSub = eventEmitter.addListener('onStreamError', (error: string) => {
      setState(prev => ({ ...prev, isStreaming: false, isConnecting: false, error }));
      Alert.alert('Stream Error', error);
    });

    const bitrateSub = eventEmitter.addListener('onBitrateUpdate', (bitrate: number) => {
      lastBitrate.current = bitrate;
    });

    return () => {
      stateSub.remove();
      errorSub.remove();
      bitrateSub.remove();
    };
  }, []);

  const startStream = useCallback(
    async (platform: string, streamKey: string, resolution: '720p' | '1080p' = '720p') => {
      try {
        if (!streamKey || streamKey.trim() === '') {
          Alert.alert('Error', 'Please enter your stream key');
          return;
        }

        let fullUrl = '';
        if (platform.toLowerCase() === 'custom') {
          if (!streamKey.startsWith('rtmp://') && !streamKey.startsWith('rtmps://')) {
            Alert.alert('Error', 'Custom platform requires a full RTMP/RTMPS URL as the stream key.');
            return;
          }
          fullUrl = streamKey;
        } else {
          const baseUrl = RTMP_URLS[platform.toLowerCase()];
          if (!baseUrl) {
            Alert.alert('Error', 'Invalid platform selected');
            return;
          }
          fullUrl = baseUrl + streamKey;
        }
        
        setState(prev => ({ ...prev, isConnecting: true, error: null }));

        // 1. Request Screen Capture Permission via Native Module
        if (!ScreenCaptureModule) {
          throw new Error('Native ScreenCaptureModule not found');
        }

        const hasPermission = await ScreenCaptureModule.requestScreenCapture();
        if (!hasPermission) {
          setState(prev => ({ ...prev, isConnecting: false }));
          Alert.alert('Permission Denied', 'Screen recording permission is required to stream.');
          return;
        }

        // 2. Start actual RTMP publishing 
        const bitrateMap = { '720p': 2500000, '1080p': 4500000 };
        const resolutionMap = { '720p': { w: 1280, h: 720 }, '1080p': { w: 1920, h: 1080 } };
        
        const config = resolutionMap[resolution];
        const bitrate = bitrateMap[resolution];

        const result = await ScreenCaptureModule.startStreaming(
          fullUrl,
          config.w,
          config.h,
          bitrate
        );

        if (result.success) {
          setState({
            isStreaming: true,
            isConnecting: false,
            platform,
            error: null,
            streamUrl: fullUrl,
          });

          // Success feedback handled by notification and onStreamStateChanged event
        } else {
          throw new Error('Failed to start streaming service');
        }

      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        setState((prev) => ({
          ...prev,
          isConnecting: false,
          isStreaming: false,
          error: errorMsg,
        }));
        Alert.alert('Streaming Error', errorMsg);
      }
    },
    []
  );

  const stopStream = useCallback(async () => {
    try {
      if (ScreenCaptureModule) {
        await ScreenCaptureModule.stopService();
      }

      setState({
        isStreaming: false,
        isConnecting: false,
        platform: null,
        error: null,
        streamUrl: null,
      });
      
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setState((prev) => ({
        ...prev,
        error: errorMsg,
      }));
    }
  }, []);

  return {
    ...state,
    startStream,
    stopStream,
  };
}

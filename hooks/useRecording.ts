import { useState, useCallback, useEffect } from 'react';
import { Alert, NativeModules, NativeEventEmitter, Platform } from 'react-native';

const { ScreenCaptureModule } = NativeModules;
const eventEmitter = new NativeEventEmitter(ScreenCaptureModule);

interface RecordingState {
  isRecording: boolean;
  filePath: string | null;
  error: string | null;
}

export function useRecording() {
  const [state, setState] = useState<RecordingState>({
    isRecording: false,
    filePath: null,
    error: null,
  });

  useEffect(() => {
    const stateSub = eventEmitter.addListener('onStreamStateChanged', (newState: string) => {
      if (newState === 'RECORDING') {
        setState(prev => ({ ...prev, isRecording: true, error: null }));
      } else if (newState === 'DISCONNECTED') {
        setState(prev => ({ ...prev, isRecording: false }));
      }
    });

    const errorSub = eventEmitter.addListener('onStreamError', (error: string) => {
      setState(prev => ({ ...prev, isRecording: false, error }));
      Alert.alert('Recording Error', error);
    });

    return () => {
      stateSub.remove();
      errorSub.remove();
    };
  }, []);

  const startRecording = useCallback(
    async (resolution: '720p' | '1080p' | '1440p' = '720p') => {
      try {
        const resolutionMap = {
          '720p': { width: 1280, height: 720, bitrate: 2500000 },
          '1080p': { width: 1920, height: 1080, bitrate: 4500000 },
          '1440p': { width: 2560, height: 1440, bitrate: 8000000 },
        };

        const config = resolutionMap[resolution];

        if (!ScreenCaptureModule) {
          Alert.alert('Error', 'Screen capture module not available');
          return;
        }

        // 1. Check/Request Overlay Permission (Draw over apps)
        const canDraw = await ScreenCaptureModule.canDrawOverlays();
        if (!canDraw) {
          const granted = await ScreenCaptureModule.requestOverlayPermission();
          if (!granted) {
            Alert.alert('Permission Required', 'Overlay permission is required for the floating facecam');
            return;
          }
        }

        // 2. Request screen capture permission
        const hasPermission = await ScreenCaptureModule.requestScreenCapture();
        if (!hasPermission) {
          Alert.alert('Permission Denied', 'Screen recording permission was denied');
          return;
        }

        // 3. Start recording
        const result = await ScreenCaptureModule.startRecording(
          config.width,
          config.height,
          160, // DPI
          config.bitrate
        );

        if (result.success) {
          setState({
            isRecording: true,
            filePath: null, // File path will be known when stopped
            error: null,
          });
        } else {
          setState((prev) => ({
            ...prev,
            error: 'Failed to start recording',
          }));
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        setState((prev) => ({
          ...prev,
          error: errorMsg,
        }));
        Alert.alert('Recording Error', errorMsg);
      }
    },
    []
  );

  const stopRecording = useCallback(async () => {
    try {
      if (!ScreenCaptureModule) {
        Alert.alert('Error', 'Screen capture module not available');
        return;
      }

      const result = await ScreenCaptureModule.stopService();

      if (result.success) {
        setState({
          isRecording: false,
          filePath: result.filePath || null,
          error: null,
        });
        return result.filePath;
      } else {
        setState((prev) => ({
          ...prev,
          error: 'Failed to stop recording',
        }));
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setState((prev) => ({
        ...prev,
        error: errorMsg,
      }));
    }
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  return {
    ...state,
    startRecording,
    stopRecording,
    clearError,
  };
}

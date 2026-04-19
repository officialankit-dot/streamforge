import { NativeModules, Alert, Platform } from 'react-native';

const { ScreenCaptureModule } = NativeModules;

export function usePermissions() {
  const checkAndRequestAll = async () => {
    if (Platform.OS !== 'android') {
      return true; // IOS logic can be added later if needed
    }

    try {
      // 1. Camera Permission
      const hasCamera = await ScreenCaptureModule.requestCameraPermission();
      if (!hasCamera) {
        Alert.alert('Permission Required', 'Camera access is needed for the live overlay.');
        return false;
      }

      // 2. Audio Permission
      const hasAudio = await ScreenCaptureModule.requestAudioPermission();
      if (!hasAudio) {
        Alert.alert('Permission Required', 'Microphone access is needed for high-quality audio.');
        return false;
      }

      // 3. Overlay Permission (Draw over apps)
      const hasOverlay = await ScreenCaptureModule.canDrawOverlays();
      if (!hasOverlay) {
        const granted = await ScreenCaptureModule.requestOverlayPermission();
        if (!granted) {
          Alert.alert('Permission Required', 'Overlay permission is needed for the control window.');
          return false;
        }
      }

      return true;
    } catch (err) {
      console.error('Permission error:', err);
      return false;
    }
  };

  return {
    checkAndRequestAll,
  };
}

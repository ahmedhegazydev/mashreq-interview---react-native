import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import AuthPracticeScreen from './screens/AuthPracticeScreen';
import { colors } from './theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <View pointerEvents="none" style={styles.topOrb} />
        <View pointerEvents="none" style={styles.bottomOrb} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardAvoider}>
          <AuthPracticeScreen />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoider: {
    flex: 1,
  },
  topOrb: {
    position: 'absolute',
    top: -80,
    right: -30,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: colors.surfaceMuted,
  },
  bottomOrb: {
    position: 'absolute',
    left: -70,
    bottom: 40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#FFE1CE',
  },
});

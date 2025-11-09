import '@/i18n/i18n';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { OptionsBottomSheetProvider } from '@/components/ui/OptionsBottomSheetProvider';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { store } from '@/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

export default function RootLayout() {

  return (
    <ThemeProvider>
      <GestureHandlerRootView style={{flex: 1}}>
        <Provider store={store}>
          <InternalLayout/>
        </Provider>
      </GestureHandlerRootView>
    </ThemeProvider>
  )
}

function InternalLayout() {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <OptionsBottomSheetProvider>
        <Stack screenOptions={{headerShown: false, contentStyle: { backgroundColor: colors.background.primary }}}>
          <Stack.Screen name="(tabs)" options={{presentation: 'modal', animation: 'slide_from_bottom', animationDuration: 500}} />
          <Stack.Screen
            name="options-select"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
        </Stack>
      </OptionsBottomSheetProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </SafeAreaView>
  );
};


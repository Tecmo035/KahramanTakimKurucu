// Ana gezinme: Stack. Karşılama → sekmeler (Karakterler, Takımım) → karakter detayı.
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CharacterProvider } from '@/context/CharacterContext';
import { TeamProvider } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  // Başlık yazı tipi yüklenene kadar bekle; yüklenemezse uygulama yine açılsın
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_700Bold: require('@/assets/fonts/BarlowCondensed_700Bold.ttf'),
    BarlowCondensed_800ExtraBold: require('@/assets/fonts/BarlowCondensed_800ExtraBold.ttf'),
  });
  if (!fontsLoaded && !fontError) return null;

  // Provider'lar en dışta: içindeki bütün ekranlar karakter ve takım verisine ulaşabilir
  return (
    <CharacterProvider>
      <TeamProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right', // ekranlar sağdan yumuşakça kayarak açılır
            contentStyle: { backgroundColor: Colors.background },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="character/[id]" />
        </Stack>
      </TeamProvider>
    </CharacterProvider>
  );
}

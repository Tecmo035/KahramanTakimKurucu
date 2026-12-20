import { Stack } from 'expo-router';
import { CharacterProvider } from '@/context/CharacterContext';

export default function RootLayout() {
  // Provider en dışta: içindeki bütün ekranlar karakter verisine ulaşabilir
  return (
    <CharacterProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </CharacterProvider>
  );
}

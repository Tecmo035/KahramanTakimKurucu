// Veri henüz hazır değilken gösterilen ekran:
// yüklenirken dönen gösterge, hata olursa mesaj ve "Tekrar Dene" butonu.
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import { Colors } from '@/constants/Colors';
import Button from '@/components/Button';

export default function LoadStatus() {
  const { error, reload } = useCharacters();

  return (
    <View style={styles.center}>
      {/* Zemin açık renk olduğu için saat ve pil yazıları koyu görünsün */}
      <StatusBar style="dark" />
      {error ? (
        <>
          <Text style={styles.text}>{error}</Text>
          <Button title="Tekrar Dene" onPress={reload} />
        </>
      ) : (
        <>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.text}>Yükleniyor...</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  text: { color: Colors.text, fontSize: 16, textAlign: 'center' },
});

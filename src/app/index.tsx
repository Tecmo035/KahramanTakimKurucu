// 1. gün: veri çekme testi. Yükleniyor, hata ve veri durumlarını gösterir.
// (Bu ekran ileride Karşılama ekranı olacak; liste kendi ekranına taşınacak.)
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import { Colors } from '@/constants/Colors';

export default function Index() {
  const { characters, loading, error, reload } = useCharacters();

  // 1) Veri gelene kadar
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.muted}>Yükleniyor...</Text>
      </View>
    );
  }

  // 2) Hata olursa
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={reload}>
          <Text style={styles.buttonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  // 3) Veri geldi
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{characters.length} karakter yüklendi</Text>
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Text style={styles.row}>
            {item.name} · {item.role} · {item.difficulty}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingTop: 60, paddingHorizontal: 20 },
  center: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: Colors.primary, fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  row: { color: Colors.text, fontSize: 16, paddingVertical: 10 },
  muted: { color: Colors.textMuted, marginTop: 12 },
  error: { color: Colors.danger, fontSize: 16, textAlign: 'center' },
  button: { backgroundColor: Colors.primary, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10, marginTop: 16 },
  buttonText: { color: Colors.background, fontWeight: 'bold', fontSize: 16 },
});

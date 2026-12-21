// Geçici test ekranı: veri çekme ve bileşenleri denemek için. Yükleniyor, hata ve veri durumlarını gösterir.
// (Bu ekran ileride Karşılama ekranı olacak; liste kendi ekranına taşınacak.)
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import { Colors } from '@/constants/Colors';
import Button from '@/components/Button';
import CharacterCard from '@/components/CharacterCard';
import StatBar from '@/components/StatBar';
import { StatColors, StatLabels } from '@/constants/Colors';
import type { Stats } from '@/types/character';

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
        <View style={styles.retry}>
          <Button title="Tekrar Dene" onPress={reload} />
        </View>
      </View>
    );
  }

  // 3) Veri geldi
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{characters.length} karakter yüklendi</Text>

      {/* Bileşen denemesi: ilk karakterin statları */}
      {characters.length > 0 && (
        <View style={styles.stats}>
          {(Object.keys(StatLabels) as (keyof Stats)[]).map((key) => (
            <StatBar key={key} label={StatLabels[key]} value={characters[0].stats[key]} color={StatColors[key]} />
          ))}
        </View>
      )}
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        // Bileşen denemesi: ilk karakteri "takımda" gibi gösteriyoruz
        renderItem={({ item }) => <CharacterCard character={item} inTeam={item.id === 1} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingTop: 60, paddingHorizontal: 20 },
  center: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: Colors.primary, fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  muted: { color: Colors.textMuted, marginTop: 12 },
  error: { color: Colors.danger, fontSize: 16, textAlign: 'center' },
  retry: { marginTop: 16 },
  stats: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, marginBottom: 16 },
});

// C. Karakter detayı. Bu ekrana adresle yalnızca id gelir (örn. /character/3);
// karakter, daha önce çekilmiş veri içinden bulunur, yeni istek atılmaz.
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCharacters } from '@/context/CharacterContext';
import type { Stats } from '@/types/character';
import Button from '@/components/Button';
import CharacterImage from '@/components/CharacterImage';
import DifficultyBadge from '@/components/DifficultyBadge';
import LoadStatus from '@/components/LoadStatus';
import StatBar from '@/components/StatBar';
import { Colors, StatColors, StatLabels } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

const STATS: (keyof Stats)[] = ['power', 'defense', 'magic', 'speed'];

export default function CharacterDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { characters, loading, error } = useCharacters();
  const insets = useSafeAreaInsets();

  // Önceki ekran varsa ona dön; ekran doğrudan açıldıysa listeye git
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/characters'));

  if (loading || error) return <LoadStatus />;

  // Adresten gelen id metindir ("3"), verideki id sayıdır (3); bu yüzden Number ile çeviriyoruz
  const character = characters.find((c) => c.id === Number(id));

  if (!character) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.description}>Karakter bulunamadı.</Text>
        <Button title="Listeye Dön" onPress={() => router.replace('/characters')} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <View style={styles.image}>
          <CharacterImage character={character} letterSize={190} />
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{character.name}</Text>
          <View style={styles.row}>
            <Text style={styles.role}>{character.role}</Text>
            <DifficultyBadge difficulty={character.difficulty} />
          </View>
          <Text style={styles.description}>{character.description}</Text>

          {/* Dört stat, aynı StatBar bileşeniyle */}
          <View style={styles.stats}>
            {STATS.map((stat) => (
              <StatBar key={stat} label={StatLabels[stat]} value={character.stats[stat]} color={StatColors[stat]} />
            ))}
          </View>
        </View>
      </ScrollView>

      <Pressable onPress={goBack} hitSlop={12} style={[styles.back, { top: insets.top + 12 }]}>
        <Text style={styles.backText}>‹ Geri</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  notFound: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', gap: 16 },
  image: { height: 300, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, overflow: 'hidden' },
  // Fotoğrafın üstünde de okunsun diye geri butonunun koyu zemini var
  back: { position: 'absolute', left: 16, backgroundColor: Colors.band, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: Colors.textLight, fontSize: 16, fontWeight: 'bold' },
  content: { padding: 20, gap: 14 },
  name: { color: Colors.text, fontSize: 34, fontFamily: Fonts.heading },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  role: { color: Colors.text, fontSize: 16, fontWeight: '500' },
  description: { color: Colors.textMuted, fontSize: 15, lineHeight: 22 },
  stats: { gap: 10, marginTop: 4 },
});

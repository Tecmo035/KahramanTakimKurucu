// Karakter listesindeki tek bir kart: görsel, ad, rol, renkli zorluk etiketi
// ve karakter takımdaysa "Takımda" işareti.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Character } from '@/types/character';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';
import CharacterImage from '@/components/CharacterImage';
import DifficultyBadge from '@/components/DifficultyBadge';

type CharacterCardProps = {
  character: Character;
  inTeam?: boolean; // takımdaysa "Takımda" işareti görünür
  onPress?: () => void; // karta basınca
};

export default function CharacterCard({ character, inTeam = false, onPress }: CharacterCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.image}>
        <CharacterImage character={character} letterSize={46} />
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {character.name}
        </Text>
        <View style={styles.row}>
          <Text style={styles.role}>{character.role}</Text>
          <DifficultyBadge difficulty={character.difficulty} />
        </View>
      </View>

      {inTeam && <Text style={styles.team}>✓ Takımda</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // görsel solda, bilgiler sağda
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    overflow: 'hidden', // görselin köşeleri de kartla birlikte yuvarlansın
    paddingRight: 14,
  },
  pressed: { opacity: 0.75 },
  image: { width: 84, height: 84 },
  info: { flex: 1, marginLeft: 14, gap: 4 },
  name: { color: Colors.text, fontSize: 21, lineHeight: 24, fontFamily: Fonts.headingBold },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  role: { color: Colors.textMuted, fontSize: 14 },
  team: { color: Colors.text, fontSize: 13, fontWeight: 'bold', marginLeft: 8 },
});

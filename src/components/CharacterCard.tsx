// Karakter listesindeki tek bir kart: görsel, ad, rol, renkli zorluk etiketi
// ve karakter takımdaysa "Takımda" işareti.
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Character } from '@/types/character';
import { Colors, DifficultyColors } from '@/constants/Colors';

type CharacterCardProps = {
  character: Character;
  inTeam?: boolean; // takımdaysa "Takımda" işareti görünür
  onPress?: () => void; // karta basınca (ileride detay ekranını açacak)
};

export default function CharacterCard({ character, inTeam = false, onPress }: CharacterCardProps) {
  // Zorluk rengini tablodan al; listede olmayan bir değer gelirse gri olsun
  const difficultyColor = DifficultyColors[character.difficulty] ?? Colors.textMuted;
  // Verideki bazı görsel linkleri açılmıyor; açılmazsa baş harfi gösteren yedek kutu çizilir
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {imageFailed ? (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>{character.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image source={{ uri: character.image }} style={styles.image} onError={() => setImageFailed(true)} />
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={styles.role}>{character.role}</Text>

        <View style={styles.row}>
          {/* Zorluk etiketi: kenar ve yazı rengi zorluğa göre */}
          <View style={[styles.badge, { borderColor: difficultyColor }]}>
            <Text style={[styles.badgeText, { color: difficultyColor }]}>{character.difficulty}</Text>
          </View>

          {inTeam && (
            <View style={styles.teamBadge}>
              <Text style={styles.teamText}>✓ Takımda</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // görsel solda, bilgiler sağda
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
  },
  pressed: { opacity: 0.85 },
  image: { width: 72, height: 72, borderRadius: 12, backgroundColor: Colors.border },
  placeholder: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.primary },
  placeholderText: { color: Colors.primary, fontSize: 28, fontWeight: 'bold' },
  info: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  name: { color: Colors.text, fontSize: 17, fontWeight: 'bold' },
  role: { color: Colors.textMuted, fontSize: 14, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  badge: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { fontSize: 12, fontWeight: 'bold' },
  teamBadge: { backgroundColor: Colors.success, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  teamText: { color: Colors.background, fontSize: 12, fontWeight: 'bold' },
});

// Karakter görseli. Verideki bazı görsel linkleri açılmıyor;
// açılmazsa yerine karakterin baş harfi gösterilir. Kartta ve detay ekranında kullanılır.
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { Character } from '@/types/character';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

type CharacterImageProps = {
  character: Character;
  letterSize: number; // baş harfin büyüklüğü
};

export default function CharacterImage({ character, letterSize }: CharacterImageProps) {
  const [failed, setFailed] = useState(false);

  // Boyutu dışarıdaki kutu belirler, görsel onu tamamen doldurur
  return (
    <View style={styles.box}>
      {failed ? (
        <Text style={[styles.letter, { fontSize: letterSize }]}>{character.name.charAt(0)}</Text>
      ) : (
        <Image source={{ uri: character.image }} style={styles.image} onError={() => setFailed(true)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, backgroundColor: Colors.band, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  letter: { color: Colors.accent, fontFamily: Fonts.heading },
});

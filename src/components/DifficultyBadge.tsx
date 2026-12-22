// Renkli zorluk etiketi: Kolay, Orta, Zor, Çok Zor. Kartta ve detay ekranında kullanılır.
import { StyleSheet, Text, View } from 'react-native';
import { DifficultyColors } from '@/constants/Colors';

export default function DifficultyBadge({ difficulty }: { difficulty: string }) {
  // Tabloda olmayan bir zorluk gelirse "Kolay" gibi çerçeveli görünsün
  const color = DifficultyColors[difficulty] ?? DifficultyColors.Kolay;

  return (
    <View style={[styles.badge, { backgroundColor: color.background, borderColor: color.border }]}>
      <Text style={[styles.text, { color: color.text }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  text: { fontSize: 12, fontWeight: 'bold' },
});

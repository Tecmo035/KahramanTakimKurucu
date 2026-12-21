// Tek bir statı (power, defense, magic, speed) renkli bir bar olarak gösterir.
// Barın doluluğu = değer / en yüksek değer. Örnek: 85 / 100 → %85 dolu.
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

type StatBarProps = {
  label: string; // ekranda görünen ad, örn. "Güç"
  value: number; // statın değeri, örn. 85
  color: string; // barın rengi
  max?: number; // barın tamamı kaç puan; verilmezse 100
};

export default function StatBar({ label, value, color, max = 100 }: StatBarProps) {
  // Yüzdeyi 0 ile 100 arasında tut (değer max'ı geçse bile bar taşmasın)
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color }]}>{value}</Text>
      </View>

      {/* Arka plan çubuğu (boş kısım) */}
      <View style={styles.track}>
        {/* Dolu kısım: genişliği yüzde olarak veriyoruz */}
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { color: Colors.text, fontSize: 15, fontWeight: '600' },
  value: { fontSize: 15, fontWeight: 'bold' },
  track: { height: 10, borderRadius: 999, backgroundColor: Colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
});

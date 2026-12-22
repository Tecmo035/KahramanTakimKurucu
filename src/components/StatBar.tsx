// Tek bir statı (power, defense, magic, speed) renkli bir bar olarak gösterir.
// Barın doluluğu = değer / en yüksek değer. Örnek: 85 / 100 → %85 dolu.
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

type StatBarProps = {
  label: string; // ekranda görünen ad, örn. "Güç"
  value: number; // statın değeri, örn. 85
  color: string; // barın rengi
  max?: number; // barın tamamı kaç puan; verilmezse 100
};

export default function StatBar({ label, value, color, max = 100 }: StatBarProps) {
  // Yüzdeyi 0 ile 100 arasında tut (değer max'ı geçse bile bar taşmasın)
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  // Bar 0'dan başlayıp kendi yüzdesine kadar yumuşakça dolar
  const [fill] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const animation = Animated.timing(fill, { toValue: percent, duration: 600, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [fill, percent]);

  // Sayıyı (0–100) genişliğe ('0%'–'100%') çevir
  const width = fill.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {/* Arka plan çubuğu (boş kısım) ve içindeki dolu kısım */}
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width, backgroundColor: color }]} />
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { width: 84, color: Colors.text, fontSize: 15, fontWeight: '500' },
  track: { flex: 1, height: 14, borderRadius: 7, backgroundColor: Colors.track, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 7 },
  value: { width: 40, textAlign: 'right', color: Colors.text, fontSize: 22, fontFamily: Fonts.headingBold },
});

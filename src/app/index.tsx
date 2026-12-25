// A. Karşılama ekranı: arma, uygulamanın adı ve "Takımını Kur" butonu.
import { router } from 'expo-router';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

const arma = require('@/assets/images/arma.png');

export default function Welcome() {
  const insets = useSafeAreaInsets();
  // Arma ekran yüksekliğine göre boyutlanır; küçük telefonda başlığın altına girmesin
  const { height } = useWindowDimensions();
  const armaHeight = Math.min(384, height * 0.42);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 32 }]}>
      {/* Arka plandaki büyük arma, sağdan taşar */}
      <Image source={arma} style={[styles.background, { top: insets.top + 24, height: armaHeight, width: armaHeight / 1.2 }]} resizeMode="contain" />

      {/* Küçük logo */}
      <View style={styles.logo}>
        <Image source={arma} style={styles.logoImage} resizeMode="contain" />
        <Text style={styles.logoText}>KTK</Text>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.title}>Kahraman{'\n'}Takım{'\n'}Kurucu</Text>
        <Text style={styles.description}>Kahramanları incele, takımını seç, takım puanını yükselt.</Text>
        {/* replace: geri tuşuyla karşılama ekranına dönülmesin */}
        <Button title="Takımını Kur" onPress={() => router.replace('/characters')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.band, paddingHorizontal: 24, justifyContent: 'space-between', overflow: 'hidden' },
  background: { position: 'absolute', right: -70 },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoImage: { width: 28, height: 34 },
  logoText: { color: Colors.textLight, fontSize: 24, fontFamily: Fonts.headingBold },
  bottom: { gap: 16 },
  title: { color: Colors.textLight, fontSize: 68, lineHeight: 62, fontFamily: Fonts.heading },
  description: { color: Colors.card, fontSize: 17, lineHeight: 24 },
});

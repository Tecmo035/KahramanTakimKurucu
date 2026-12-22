// D. Takımım sekmesi. Takım verisi (Context + AsyncStorage) 4. günde eklenecek;
// şimdilik takım hep boş olduğu için boş takım mesajı görünüyor.
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

export default function Team() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Takımım" />
      <View style={styles.empty}>
        <Text style={styles.title}>Takımın henüz boş</Text>
        <Text style={styles.text}>Karakterler sekmesinden kahraman seçerek takımını kurabilirsin.</Text>
        <Button title="Karakterlere Git" onPress={() => router.navigate('/characters')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, justifyContent: 'center', paddingHorizontal: 32, gap: 14 },
  title: { color: Colors.text, fontSize: 34, fontFamily: Fonts.heading },
  text: { color: Colors.textMuted, fontSize: 16, lineHeight: 23 },
});

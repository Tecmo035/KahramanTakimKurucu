// Sekmelerin üstündeki petrol renkli bant: solda başlık, sağda kısa bilgi.
// Arama kutusu gibi ek içerik verilirse (children) başlığın altında görünür.
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';

type ScreenHeaderProps = {
  title: string;
  info?: string; // örn. "6 karakter"
  children?: ReactNode;
};

export default function ScreenHeader({ title, info, children }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets(); // telefonun çentik / durum çubuğu boşluğu

  return (
    <View style={[styles.band, { paddingTop: insets.top + 16 }]}>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {info && <Text style={styles.info}>{info}</Text>}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    backgroundColor: Colors.band,
    paddingHorizontal: 20,
    paddingBottom: 18,
    gap: 14,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: Colors.textLight, fontSize: 36, fontFamily: Fonts.heading },
  info: { color: Colors.accent, fontSize: 20, fontFamily: Fonts.headingBold },
});

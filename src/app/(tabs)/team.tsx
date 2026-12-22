// D. Takımım sekmesi (içeriği sonraki adımda eklenecek).
import { StyleSheet, View } from 'react-native';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';

export default function Team() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Takımım" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
});

// Alt sekmeler: Karakterler ve Takımım.
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade', // sekmeler arası yumuşak geçiş
        tabBarActiveTintColor: Colors.text,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: styles.bar,
        tabBarLabelStyle: styles.label,
        tabBarLabelPosition: 'below-icon',
        // Simge yerine, açık olan sekmenin üstünde renkli bir çizgi
        tabBarIconStyle: styles.icon,
        tabBarIcon: ({ focused }) => <View style={[styles.line, focused && styles.lineActive]} />,
      }}
    >
      <Tabs.Screen name="characters" options={{ title: 'Karakterler' }} />
      <Tabs.Screen name="team" options={{ title: 'Takımım' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: Colors.background, borderTopColor: Colors.track },
  label: { fontSize: 15, fontWeight: 'bold' },
  icon: { width: 64, height: 14 },
  line: { width: 64, height: 4, borderRadius: 2 },
  lineActive: { backgroundColor: Colors.primary },
});

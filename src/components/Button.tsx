// Uygulamanın her yerinde kullanılan buton bileşeni.
// variant ile görünüşü seçilir; disabled olunca soluklaşır ve basılamaz.
// Basınca hafifçe küçülür, bırakınca yumuşakça eski boyutuna döner.
import { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger'; // verilmezse 'primary'
  disabled?: boolean;
};

export default function Button({ title, onPress, variant = 'primary', disabled = false }: ButtonProps) {
  // Butonun büyüklüğü: 1 = normal, 0.97 = basılı
  const [scale] = useState(() => new Animated.Value(1));

  const animateTo = (value: number) => {
    Animated.spring(scale, { toValue: value, speed: 40, bounciness: 6, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        disabled={disabled}
        accessibilityRole="button"
        style={[styles.button, styles[variant], disabled && styles.disabled]}
      >
        <Text style={[styles.text, textStyles[variant], disabled && textStyles.disabled]}>{title}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 14, paddingHorizontal: 18, borderRadius: 16, alignItems: 'center' },
  primary: { backgroundColor: Colors.primary },
  secondary: { backgroundColor: Colors.card },
  danger: { backgroundColor: Colors.dangerSoft },
  disabled: { backgroundColor: Colors.track },
  text: { fontSize: 16, fontWeight: 'bold' },
});

const textStyles = StyleSheet.create({
  primary: { color: Colors.textLight },
  secondary: { color: Colors.text },
  danger: { color: Colors.primary },
  disabled: { color: Colors.textMuted },
});

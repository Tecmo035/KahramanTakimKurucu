// Uygulamanın her yerinde kullanılan buton bileşeni.
// variant ile görünüşü seçilir; disabled olunca soluklaşır ve basılamaz.
import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger'; // verilmezse 'primary'
  disabled?: boolean;
};

export default function Button({ title, onPress, variant = 'primary', disabled = false }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      // pressed: parmak butonun üstündeyken true olur, basılma hissi verir
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.text, variant === 'primary' && styles.textDark]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: Colors.primary },
  secondary: { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border },
  danger: { backgroundColor: Colors.danger },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  text: { color: Colors.text, fontSize: 16, fontWeight: 'bold' },
  textDark: { color: Colors.background }, // altın butonda koyu yazı daha okunaklı
});

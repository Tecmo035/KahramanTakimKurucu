// Uygulamanın 4 rengi (Figma'daki palet). Bir rengi değiştirmek için sadece burayı düzenlemek yeterli.
const petrol = '#12454E';
const acik = '#E9EFEC';
const kiremit = '#C8402A';
const hardal = '#F2B632';

export const Colors = {
  background: acik, // ekran arka planı
  band: petrol, // üst bantlar, görsel arkası
  primary: kiremit, // ana butonlar
  accent: hardal, // puan, baş harfler
  text: petrol, // açık zemindeki yazı
  textLight: acik, // koyu zemindeki yazı

  // Paletin açık tonları (petrol ve kiremitin açık zemin üstündeki hâli)
  textMuted: '#3A636A', // ikincil yazı
  card: '#D8E1DF', // kart ve rol butonu zemini
  track: '#CFDAD9', // stat barının boş kısmı
  dangerSoft: '#E5DAD5', // "Çıkar" butonunun zemini
};

// Zorluk etiketinin renkleri (JSON'daki difficulty değerleri)
type BadgeColor = { background: string; text: string; border: string };
export const DifficultyColors: Record<string, BadgeColor> = {
  Kolay: { background: 'transparent', text: petrol, border: petrol },
  Orta: { background: hardal, text: petrol, border: hardal },
  Zor: { background: kiremit, text: acik, border: kiremit },
  'Çok Zor': { background: petrol, text: acik, border: petrol },
};

// Stat barlarının renkleri ve ekranda görünen Türkçe adları
export const StatColors = {
  power: kiremit,
  defense: petrol,
  magic: hardal,
  speed: '#7E9A9D', // petrolün açık tonu
};

export const StatLabels = {
  power: 'Güç',
  defense: 'Savunma',
  magic: 'Büyü',
  speed: 'Hız',
};

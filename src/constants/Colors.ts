// Uygulamanın renkleri tek yerde; bir rengi değiştirmek için sadece burayı düzenlemek yeterli
export const Colors = {
  background: '#0f1020', // koyu lacivert arka plan
  card: '#1b1d36', // kart arka planı
  border: '#2c2f52', // kart kenarı
  primary: '#f5b83d', // altın sarısı (butonlar, vurgu)
  text: '#ffffff',
  textMuted: '#a3a6c4', // ikincil yazı
  danger: '#e5484d', // hata mesajı, "Çıkar" butonu
  success: '#2fbf71', // "Takımda" işareti
};

// Zorluk etiketinin renkleri (JSON'daki difficulty değerleri)
export const DifficultyColors: Record<string, string> = {
  Kolay: '#2fbf71', // yeşil
  Orta: '#f5b83d', // altın
  Zor: '#f2772f', // turuncu
  'Çok Zor': '#e5484d', // kırmızı
};

// Stat barlarının renkleri ve ekranda görünen Türkçe adları
export const StatColors = {
  power: '#e5484d', // kırmızı
  defense: '#3d8bf5', // mavi
  magic: '#a35cf5', // mor
  speed: '#2fbf71', // yeşil
};

export const StatLabels = {
  power: 'Güç',
  defense: 'Savunma',
  magic: 'Büyü',
  speed: 'Hız',
};

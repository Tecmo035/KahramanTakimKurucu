// Hocanın GitHub'daki JSON dosyasındaki bir karakterin biçimi
export type Stats = {
  power: number;
  defense: number;
  magic: number;
  speed: number;
};

export type Character = {
  id: number;
  name: string;
  role: string; // Tank, Suikastçı, Büyücü, Destek, Dövüşçü, Savaşçı
  difficulty: string; // Kolay, Orta, Zor, Çok Zor
  image: string; // görselin internet adresi
  description: string;
  stats: Stats;
};

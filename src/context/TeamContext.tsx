// Takım verisi: Context ile tutulur, liste, detay ve Takımım ekranları aynı takımı görür.
// Karakterlerin tamamını değil sadece id'lerini saklıyoruz; bilgileri çekilen veriden bulunuyor.
// Takım AsyncStorage ile telefona kaydedilir, uygulama kapanıp açılınca geri gelir.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TEAM_CAPACITY } from '@/constants/teamRule';

type TeamContextType = {
  teamIds: number[]; // takımdaki karakterlerin id'leri, eklenme sırasıyla
  isFull: boolean; // kapasite doldu mu?
  isInTeam: (id: number) => boolean;
  addToTeam: (id: number) => void;
  removeFromTeam: (id: number) => void;
};

const STORAGE_KEY = 'takim'; // kaydın telefondaki adı

// Kayıtlı takımı okur. AsyncStorage sadece metin saklar; JSON.parse metni tekrar diziye çevirir.
async function readSavedTeam(): Promise<number[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    const ids: unknown = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(ids)) return [];
    // Kapasite sonradan küçültülmüşse fazlasını alma
    return ids.filter((id) => typeof id === 'number').slice(0, TEAM_CAPACITY);
  } catch {
    return []; // kayıt okunamazsa boş takımla devam et
  }
}

const TeamContext = createContext<TeamContextType | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  const [teamIds, setTeamIds] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false); // kayıtlı takım okundu mu?

  // 1) Uygulama açılınca bir kez: kayıtlı takımı oku
  useEffect(() => {
    let ignore = false;
    readSavedTeam().then((ids) => {
      if (ignore) return;
      setTeamIds(ids);
      setLoaded(true);
    });
    return () => {
      ignore = true;
    };
  }, []);

  // 2) Takım her değiştiğinde: kaydet. Okuma bitmeden kaydetmiyoruz, yoksa boş takım eskisinin üstüne yazılırdı.
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(teamIds)).catch(() => {
      // Kaydedilemezse takım bu açılışta yine çalışır
    });
  }, [teamIds, loaded]);

  const isFull = teamIds.length >= TEAM_CAPACITY;
  const isInTeam = (id: number) => teamIds.includes(id);

  const addToTeam = (id: number) => {
    setTeamIds((current) => {
      // Takım kuralları: aynı karakter iki kez eklenemez, kapasite aşılamaz
      if (current.includes(id) || current.length >= TEAM_CAPACITY) return current;
      return [...current, id];
    });
  };

  const removeFromTeam = (id: number) => {
    setTeamIds((current) => current.filter((teamId) => teamId !== id));
  };

  // Kayıt okunana kadar (çok kısa) ekranı bekletiyoruz
  if (!loaded) return null;

  return (
    <TeamContext value={{ teamIds, isFull, isInTeam, addToTeam, removeFromTeam }}>{children}</TeamContext>
  );
}

// Ekranlar takımı bu hook ile okur
export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam, TeamProvider içinde kullanılmalı');
  }
  return context;
}

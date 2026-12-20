// Karakter verisi: uygulama açılınca GitHub'dan BİR KEZ çekilir ve Context ile bütün ekranlara dağıtılır.
// Liste, detay ve takım ekranları veriyi buradan okur; tekrar istek atmaz.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Character } from '@/types/character';

const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

// Context'in içinde neler olacak
type CharacterContextType = {
  characters: Character[];
  loading: boolean;
  error: string | null;
  reload: () => void; // hata olursa "Tekrar Dene" butonu bunu çağırır
};

const CharacterContext = createContext<CharacterContextType | null>(null);

export function CharacterProvider({ children }: { children: ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0); // artınca effect yeniden çalışır

  useEffect(() => {
    let ignore = false; // effect temizlendikten sonra gelen cevabı yok saymak için

    async function loadCharacters() {
      try {
        const response = await fetch(API_URL); // GET isteği
        if (!response.ok) {
          // fetch sadece bağlantı koparsa hata verir; 404/500 gibi durumları biz kontrol ederiz
          throw new Error(`Sunucu hatası: ${response.status}`);
        }
        const data: Character[] = await response.json();
        if (!ignore) setCharacters(data);
      } catch {
        if (!ignore) setError('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCharacters();
    return () => {
      ignore = true;
    };
  }, [reloadKey]); // ilk açılışta ve sadece "Tekrar Dene"ye basınca çalışır

  const reload = () => {
    setError(null);
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  return <CharacterContext value={{ characters, loading, error, reload }}>{children}</CharacterContext>;
}

// Ekranlar veriyi bu hook ile okur
export function useCharacters() {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacters, CharacterProvider içinde kullanılmalı');
  }
  return context;
}

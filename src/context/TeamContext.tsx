// Takım verisi: Context ile tutulur, liste, detay ve Takımım ekranları aynı takımı görür.
// Karakterlerin tamamını değil sadece id'lerini saklıyoruz; bilgileri çekilen veriden bulunuyor.
import { createContext, useContext, useState, type ReactNode } from 'react';
import { TEAM_CAPACITY } from '@/constants/teamRule';

type TeamContextType = {
  teamIds: number[]; // takımdaki karakterlerin id'leri, eklenme sırasıyla
  isFull: boolean; // kapasite doldu mu?
  isInTeam: (id: number) => boolean;
  addToTeam: (id: number) => void;
  removeFromTeam: (id: number) => void;
};

const TeamContext = createContext<TeamContextType | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  const [teamIds, setTeamIds] = useState<number[]>([]);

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

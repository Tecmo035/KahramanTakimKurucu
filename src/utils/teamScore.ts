// Takım Puanı = takımın dört stat toplamı + ağırlıklı statın toplamı
// Örnek (ağırlık power): Aelthos + Lyra + Ignis → 710 + 235 = 945
import type { Character, Stats } from '@/types/character';

export function calculateTeamScore(team: Character[], weightedStat: keyof Stats) {
  // Her karakterin dört statını toplayıp birbirine ekle
  const statTotal = team.reduce((sum, { stats }) => sum + stats.power + stats.defense + stats.magic + stats.speed, 0);
  // Ağırlıklı statı bir kez daha ekle
  const bonus = team.reduce((sum, { stats }) => sum + stats[weightedStat], 0);

  return { statTotal, bonus, score: statTotal + bonus };
}

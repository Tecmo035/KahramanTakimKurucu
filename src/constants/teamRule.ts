// Kişisel takım kuralı. Öğrenci numaramın (241000110381) son hanesi 1 olduğu için:
//
//   Son hane        | 0–1   | 2–3     | 4–5   | 6–7   | 8–9
//   Kapasite        | 3     | 3       | 4     | 4     | 4
//   Ağırlıklı stat  | power | defense | magic | speed | power
//
// Kuralı değiştirmek için sadece bu iki satırı değiştirmek yeterli.
import type { Stats } from '@/types/character';

export const TEAM_CAPACITY = 3;
export const WEIGHTED_STAT: keyof Stats = 'power';

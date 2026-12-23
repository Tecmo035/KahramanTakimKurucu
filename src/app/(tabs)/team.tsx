// D. Takımım sekmesi: takımdaki karakterler, "Çıkar" butonları ve takım puanı.
// Takım boşsa bir mesaj gösterilir.
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import { useTeam } from '@/context/TeamContext';
import Button from '@/components/Button';
import CharacterCard from '@/components/CharacterCard';
import LoadStatus from '@/components/LoadStatus';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors, StatLabels } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';
import { TEAM_CAPACITY, WEIGHTED_STAT } from '@/constants/teamRule';
import { calculateTeamScore } from '@/utils/teamScore';

export default function Team() {
  const { characters, loading, error } = useCharacters();
  const { teamIds, removeFromTeam } = useTeam();

  if (loading || error) return <LoadStatus />;

  // Takımda sadece id'ler var; karakterlerin bilgilerini çekilmiş veriden buluyoruz (yeni istek yok)
  const team = teamIds.map((id) => characters.find((c) => c.id === id)).filter((c) => c !== undefined);
  const teamInfo = `${team.length}/${TEAM_CAPACITY}`;

  if (team.length === 0) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Takımım" info={teamInfo} />
        <View style={styles.empty}>
          <Text style={styles.title}>Takımın henüz boş</Text>
          <Text style={styles.text}>Karakterler sekmesinden en fazla {TEAM_CAPACITY} kahraman seçebilirsin.</Text>
          <Button title="Karakterlere Git" onPress={() => router.navigate('/characters')} />
        </View>
      </View>
    );
  }

  const { statTotal, bonus, score } = calculateTeamScore(team, WEIGHTED_STAT);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Takımım" info={teamInfo}>
        <View style={styles.scoreRow}>
          <Text style={styles.score}>{score}</Text>
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreTitle}>Takım puanı</Text>
            <Text style={styles.scoreText}>{statTotal} stat toplamı</Text>
            <Text style={styles.scoreText}>
              + {bonus} {StatLabels[WEIGHTED_STAT].toLocaleLowerCase('tr')} bonusu
            </Text>
          </View>
        </View>
      </ScreenHeader>

      <FlatList
        data={team}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.member}>
            <CharacterCard
              character={item}
              onPress={() => router.push({ pathname: '/character/[id]', params: { id: String(item.id) } })}
            />
            <Button title="Çıkar" variant="danger" onPress={() => removeFromTeam(item.id)} />
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, justifyContent: 'center', paddingHorizontal: 32, gap: 14 },
  title: { color: Colors.text, fontSize: 34, fontFamily: Fonts.heading },
  text: { color: Colors.textMuted, fontSize: 16, lineHeight: 23 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  score: { color: Colors.accent, fontSize: 84, lineHeight: 84, fontFamily: Fonts.heading },
  scoreInfo: { gap: 4 },
  scoreTitle: { color: Colors.textLight, fontSize: 15, fontWeight: 'bold' },
  scoreText: { color: Colors.card, fontSize: 15 },
  list: { padding: 20, gap: 18 },
  member: { gap: 6 },
});

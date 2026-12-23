// B. Karakter listesi: çekilen veri FlatList ile gösterilir.
// Ada göre arama (TextInput) ve role göre filtre (Pressable) birlikte çalışır.
import { useState } from 'react';
import { router } from 'expo-router';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import { useTeam } from '@/context/TeamContext';
import CharacterCard from '@/components/CharacterCard';
import LoadStatus from '@/components/LoadStatus';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { TEAM_CAPACITY } from '@/constants/teamRule';

const ALL = 'Tümü';

// Aramada büyük/küçük harf ve ı/i farkı önemli olmasın: "IGNIS", "ıgnis" ve "ignis" aynı sonucu verir
function normalize(text: string) {
  return text.trim().toLocaleLowerCase('tr').replace(/ı/g, 'i');
}

export default function Characters() {
  const { characters, loading, error } = useCharacters();
  const { teamIds, isInTeam } = useTeam();
  const [search, setSearch] = useState(''); // arama kutusundaki yazı
  const [role, setRole] = useState(ALL); // seçili rol butonu

  if (loading || error) return <LoadStatus />;

  // Rol butonları veriden çıkarılır (Set, aynı rolün iki kez yazılmasını önler)
  const roles = [ALL, ...new Set(characters.map((c) => c.role))];

  // Bir karakterin görünmesi için İKİ şart da sağlanmalı: rol uymalı VE ad aramayı içermeli
  const filtered = characters.filter((c) => {
    const roleMatches = role === ALL || c.role === role;
    const nameMatches = normalize(c.name).includes(normalize(search));
    return roleMatches && nameMatches;
  });

  return (
    <View style={styles.container}>
      <ScreenHeader title="Karakterler" info={`Takım ${teamIds.length}/${TEAM_CAPACITY}`}>
        <TextInput
          style={styles.search}
          value={search}
          onChangeText={setSearch}
          placeholder="Karakter ara"
          placeholderTextColor={Colors.textMuted}
          autoCorrect={false}
        />
      </ScreenHeader>

      {/* Rol butonları: sığmayanlar yana kaydırılarak görülür */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.roles}>
          {roles.map((r) => {
            const active = r === role;
            return (
              <Pressable key={r} onPress={() => setRole(r)} style={[styles.role, active && styles.roleActive]}>
                <Text style={[styles.roleText, active && styles.roleTextActive]}>{r}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        // Detay ekranına sadece id gönderiyoruz, karakterin kendisini değil
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() => router.push({ pathname: '/character/[id]', params: { id: String(item.id) } })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Bu aramaya uyan karakter yok.</Text>}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled" // klavye açıkken de karta tek dokunuş yetsin
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  search: {
    backgroundColor: Colors.background,
    color: Colors.text,
    fontSize: 16,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  roles: { paddingHorizontal: 20, paddingTop: 16, gap: 6 },
  role: { backgroundColor: Colors.card, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 9 },
  roleActive: { backgroundColor: Colors.band },
  roleText: { color: Colors.text, fontSize: 14, fontWeight: '500' },
  roleTextActive: { color: Colors.textLight },
  list: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20, gap: 10 },
  empty: { color: Colors.textMuted, fontSize: 16, textAlign: 'center', marginTop: 40 },
});

// B. Karakter listesi: çekilen veri FlatList ile gösterilir.
import { FlatList, StyleSheet, View } from 'react-native';
import { useCharacters } from '@/context/CharacterContext';
import CharacterCard from '@/components/CharacterCard';
import LoadStatus from '@/components/LoadStatus';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';

export default function Characters() {
  const { characters, loading, error } = useCharacters();

  if (loading || error) return <LoadStatus />;

  return (
    <View style={styles.container}>
      <ScreenHeader title="Karakterler" info={`${characters.length} karakter`} />
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CharacterCard character={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 20, gap: 10 },
});

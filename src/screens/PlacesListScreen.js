import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { obtenerLugares } from '../storage/storage';
import PlaceCard from '../components/PlaceCard';

export default function PlacesListScreen({ navigation }) {
  const [lugares, setLugares] = useState([]);

  const cargarLugares = async () => {
    const data = await obtenerLugares();
    console.log('Lugares cargados:', data.length); // Para verificar
    setLugares(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => cargarLugares());
    cargarLugares();
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Todos los Lugares</Text>
      <Text style={styles.subtitle}>Universidad Don Bosco ({lugares.length} lugares)</Text>
      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PlaceCard 
            place={item} 
            onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })} 
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF8F0' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#5D9B8C', paddingTop: 20, paddingHorizontal: 15, backgroundColor: '#FDF8F0' },
  subtitle: { fontSize: 14, color: '#A8C4B8', paddingBottom: 10, paddingHorizontal: 15, backgroundColor: '#FDF8F0' },
  list: { paddingBottom: 20, paddingHorizontal: 5 },
});
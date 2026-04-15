import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { obtenerLugares } from '../storage/storage';
import PlaceCard from '../components/PlaceCard';
import { calcularDistancia, ordenarPorDistancia } from '../utils/gpsUtils';

export default function NearbyPlacesScreen({ navigation }) {
  const [lugares, setLugares] = useState([]);
  const [ubicacion, setUbicacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [permisoDenegado, setPermisoDenegado] = useState(false);

  const obtenerUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setPermisoDenegado(true);
      setCargando(false);
      Alert.alert('Permiso Denegado', 'Activa el GPS para ver lugares cercanos');
      return;
    }
    const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    setUbicacion({ lat: location.coords.latitude, lng: location.coords.longitude });
  };

  const cargarLugaresCercanos = async () => {
    const data = await obtenerLugares();
    console.log('Lugares para cercanos:', data.length); // Para verificar
    if (ubicacion) {
      const conDistancia = data.map(lugar => ({
        ...lugar,
        distancia: calcularDistancia(ubicacion.lat, ubicacion.lng, lugar.lat, lugar.lng)
      }));
      setLugares(ordenarPorDistancia(conDistancia));
    } else {
      setLugares(data);
    }
    setCargando(false);
  };

  useEffect(() => { obtenerUbicacion(); }, []);
  useEffect(() => { if (ubicacion) cargarLugaresCercanos(); }, [ubicacion]);

  if (cargando) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#B8E0D2" />
        <Text style={styles.loadingText}>Obteniendo ubicación...</Text>
      </View>
    );
  }

  if (permisoDenegado) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>❌ Permiso de ubicación denegado</Text>
        <TouchableOpacity style={styles.button} onPress={obtenerUbicacion}>
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Lugares Cercanos</Text>
      <Text style={styles.subtitle}>Ordenados por distancia desde tu ubicación ({lugares.length} lugares)</Text>
      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <PlaceCard 
              place={item} 
              onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })} 
            />
            {item.distancia !== undefined && (
              <Text style={styles.distanceText}>📏 Distancia: {item.distancia.toFixed(2)} km</Text>
            )}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF8F0' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#5D9B8C', paddingTop: 20, paddingHorizontal: 15, backgroundColor: '#FDF8F0' },
  subtitle: { fontSize: 12, color: '#A8C4B8', paddingBottom: 10, paddingHorizontal: 15, backgroundColor: '#FDF8F0' },
  list: { paddingBottom: 20, paddingHorizontal: 5 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FDF8F0' },
  loadingText: { marginTop: 10, color: '#A8C4B8' },
  distanceText: { fontSize: 12, color: '#5D9B8C', fontWeight: 'bold', marginLeft: 20, marginTop: -8, marginBottom: 8 },
  errorText: { fontSize: 16, color: '#D4A5A5', textAlign: 'center' },
  button: { backgroundColor: '#B8E0D2', padding: 12, borderRadius: 25, marginTop: 20, paddingHorizontal: 25 },
  buttonText: { color: '#4A6B5E', fontWeight: '600' },
});
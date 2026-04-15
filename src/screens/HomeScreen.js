import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground 
      source={{ uri: 'https://www.udb.edu.sv/wp-content/uploads/2021/03/fachada-udb.jpg' }}
      style={styles.background}
      imageStyle={{ opacity: 0.2 }}
    >
      <View style={styles.container}>
        <Text style={styles.title}>🏛️ UDB Guía Campus</Text>
        <Text style={styles.subtitle}>Encuentra tu camino en la Universidad Don Bosco</Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PlacesList')}>
          <Text style={styles.buttonText}>📋 Ver Todos los Lugares</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('NearbyPlaces')}>
          <Text style={styles.buttonText}>📍 Lugares Cercanos</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: 'rgba(253,248,240,0.92)' },
  title: { fontSize: 34, fontWeight: 'bold', color: '#5D9B8C', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#A8C4B8', marginBottom: 40, textAlign: 'center' },
  button: { backgroundColor: '#B8E0D2', paddingVertical: 15, paddingHorizontal: 30, borderRadius: 25, marginVertical: 10, width: '80%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  buttonText: { color: '#4A6B5E', fontSize: 18, fontWeight: '600' },
});
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PlaceCard({ place, onPress }) {
  const getIcon = (tipo) => {
    switch(tipo) {
      case 'Edificio': return '🏛️';
      case 'Salón': return '🎭';
      case 'Laboratorio': return '🔬';
      case 'Oficina': return '💼';
      default: return '📍';
    }
  };

  const getPastelColor = (tipo) => {
    switch(tipo) {
      case 'Edificio': return '#B8E0D2';  // Verde pastel
      case 'Salón': return '#FFD9B5';     // Naranja pastel
      case 'Laboratorio': return '#D4B8D9'; // Morado pastel
      case 'Oficina': return '#B5D8FF';     // Azul pastel
      default: return '#E0E0E0';
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: getPastelColor(place.tipo) }]} 
      onPress={onPress}
    >
      <Text style={styles.icon}>{getIcon(place.tipo)}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{place.nombre}</Text>
        <Text style={styles.type}>{place.tipo}</Text>
        <Text numberOfLines={2} style={styles.description}>{place.descripcion}</Text>
        <Text style={styles.stats}>📸 {place.fotos?.length || 0} fotos | ✍️ {place.resenas?.length || 0} reseñas</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { 
    flexDirection: 'row', 
    borderRadius: 16, 
    padding: 14, 
    marginVertical: 8, 
    marginHorizontal: 10,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 6, 
    elevation: 4 
  },
  icon: { fontSize: 44, marginRight: 14 },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#2D5A4A' },
  type: { 
    fontSize: 12, 
    color: '#fff', 
    backgroundColor: '#5D9B8C', 
    paddingHorizontal: 10, 
    paddingVertical: 3, 
    borderRadius: 12, 
    alignSelf: 'flex-start', 
    marginTop: 4 
  },
  description: { fontSize: 14, color: '#4A6B5E', marginTop: 6 },
  stats: { fontSize: 12, color: '#6B8F80', marginTop: 6, fontWeight: '500' },
});
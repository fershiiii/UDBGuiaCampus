import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { agregarResena } from '../storage/storage';

export default function AddReviewScreen({ route, navigation }) {
  const { placeId } = route.params;
  const [texto, setTexto] = useState('');

  const guardar = async () => {
    if (!texto.trim()) {
      Alert.alert('Error', 'Escribe una reseña');
      return;
    }
    await agregarResena(placeId, texto);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✍️ Escribe tu reseña</Text>
      <TextInput
        style={styles.input}
        placeholder="¿Qué opinas de este lugar?"
        placeholderTextColor="#B8D0C4"
        value={texto}
        onChangeText={setTexto}
        multiline
        numberOfLines={6}
      />
      <TouchableOpacity style={styles.button} onPress={guardar}>
        <Text style={styles.buttonText}>📝 Guardar Reseña</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FDF8F0' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#5D9B8C' },
  input: { borderWidth: 1, borderColor: '#D4E8DE', borderRadius: 16, padding: 15, fontSize: 16, minHeight: 140, textAlignVertical: 'top', backgroundColor: '#FFF', color: '#4A6B5E' },
  button: { backgroundColor: '#B8E0D2', padding: 15, borderRadius: 25, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#4A6B5E', fontSize: 18, fontWeight: '600' },
});
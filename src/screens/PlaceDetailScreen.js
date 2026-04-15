import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useEffect, useState } from "react";
import { obtenerLugares, agregarFoto } from "../storage/storage";
import * as ImagePicker from "expo-image-picker";

export default function PlaceDetailScreen({ route, navigation }) {
  const { placeId } = route.params;
  const [place, setPlace] = useState(null);

  const cargarLugar = async () => {
    const lugares = await obtenerLugares();
    const encontrado = lugares.find((l) => l.id === placeId);
    setPlace(encontrado);
  };

  useEffect(() => {
    cargarLugar();
    if (place?.nombre) {
      navigation.setOptions({ title: place.nombre });
    }
  }, [placeId, place?.nombre]);

  // 📸 Tomar foto con la cámara
  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permiso denegado",
        "Necesitas permitir el acceso a la cámara",
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: true,
    });
    if (!result.canceled) {
      await agregarFoto(placeId, result.assets[0].uri);
      cargarLugar();
    }
  };

  // 🖼️ Seleccionar de galería
  const seleccionarDeGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permiso denegado",
        "Necesitas permitir el acceso a la galería",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled) {
      await agregarFoto(placeId, result.assets[0].uri);
      cargarLugar();
    }
  };

  // 📱 Mostrar opciones al usuario
  const mostrarOpcionesFoto = () => {
    Alert.alert("Agregar Foto", "¿Cómo quieres agregar la foto?", [
      { text: "📸 Tomar foto", onPress: tomarFoto },
      { text: "🖼️ Seleccionar de galería", onPress: seleccionarDeGaleria },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  if (!place)
    return (
      <View style={styles.centered}>
        <Text>Cargando...</Text>
      </View>
    );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.name}>{place.nombre}</Text>
      <Text style={styles.type}>📌 {place.tipo}</Text>
      <Text style={styles.description}>{place.descripcion}</Text>

      <Text style={styles.sectionTitle}>📸 Fotografías</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {place.fotos?.length > 0 ? (
          place.fotos.map((foto, i) => (
            <Image key={i} source={{ uri: foto }} style={styles.image} />
          ))
        ) : (
          <Text style={styles.emptyText}>No hay fotos aún</Text>
        )}
      </ScrollView>

      {/* Botón que muestra opciones de cámara o galería */}
      <TouchableOpacity style={styles.addButton} onPress={mostrarOpcionesFoto}>
        <Text style={styles.addButtonText}>
          📸 Agregar Foto (Cámara o Galería)
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>✍️ Reseñas</Text>
      {place.resenas?.length > 0 ? (
        place.resenas.map((r, i) => (
          <View key={i} style={styles.reviewCard}>
            <Text style={styles.reviewText}>{r.texto}</Text>
            <Text style={styles.date}>{r.fecha}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.emptyText}>No hay reseñas aún</Text>
      )}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddReview", { placeId })}
      >
        <Text style={styles.addButtonText}>✏️ Agregar Reseña</Text>
      </TouchableOpacity>
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FDF8F0", padding: 16 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FDF8F0",
  },
  name: { fontSize: 28, fontWeight: "bold", color: "#5D9B8C", marginBottom: 4 },
  type: { fontSize: 16, color: "#A8C4B8", marginBottom: 12 },
  description: {
    fontSize: 16,
    color: "#6B8F80",
    marginBottom: 16,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 12,
    color: "#5D9B8C",
  },
  image: { width: 150, height: 150, marginRight: 12, borderRadius: 12 },
  emptyText: {
    color: "#B8D0C4",
    fontSize: 14,
    fontStyle: "italic",
    marginVertical: 10,
  },
  addButton: {
    backgroundColor: "#B8E0D2",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
    marginVertical: 10,
  },
  addButtonText: { color: "#4A6B5E", fontSize: 16, fontWeight: "600" },
  reviewCard: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reviewText: { fontSize: 14, color: "#4A6B5E" },
  date: { fontSize: 10, color: "#A8C4B8", marginTop: 6 },
  bottomSpacing: { height: 40 },
});

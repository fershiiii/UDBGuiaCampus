import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import PlacesListScreen from './src/screens/PlacesListScreen';
import NearbyPlacesScreen from './src/screens/NearbyPlacesScreen';
import PlaceDetailScreen from './src/screens/PlaceDetailScreen';
import AddReviewScreen from './src/screens/AddReviewScreen';
import { inicializarLugares, reiniciarDatos } from './src/storage/storage';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    // Primero forza el reinicio de datos
    reiniciarDatos().then(() => {
      console.log('✅ Datos reiniciados con 18 lugares');
    });
    inicializarLugares();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#5D9B8C' },
          headerTintColor: '#FFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'UDB Guía Campus' }} />
        <Stack.Screen name="PlacesList" component={PlacesListScreen} options={{ title: 'Todos los Lugares' }} />
        <Stack.Screen name="NearbyPlaces" component={NearbyPlacesScreen} options={{ title: 'Lugares Cercanos' }} />
        <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} options={{ title: 'Detalle' }} />
        <Stack.Screen name="AddReview" component={AddReviewScreen} options={{ title: 'Agregar Reseña' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
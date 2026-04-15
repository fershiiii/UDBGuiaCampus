import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'udb_lugares';

// 📌 Datos completos de la Universidad Don Bosco Soyapango - 18 lugares
const datosIniciales = [
  {
    id: 1,
    nombre: 'Edificio Académico A',
    tipo: 'Edificio',
    descripcion: 'Aulas de ingeniería y sistemas',
    lat: 13.7036,
    lng: -89.2031,
    fotos: [],
    resenas: []
  },
  {
    id: 2,
    nombre: 'Edificio Académico B',
    tipo: 'Edificio',
    descripcion: 'Aulas de ciencias y matemáticas',
    lat: 13.7039,
    lng: -89.2028,
    fotos: [],
    resenas: []
  },
  {
    id: 3,
    nombre: 'Edificio Académico C',
    tipo: 'Edificio',
    descripcion: 'Aulas de idiomas y comunicación',
    lat: 13.7042,
    lng: -89.2025,
    fotos: [],
    resenas: []
  },
  {
    id: 4,
    nombre: 'Edificio 2',
    tipo: 'Edificio',
    descripcion: 'Aulas de primer año',
    lat: 13.7033,
    lng: -89.2035,
    fotos: [],
    resenas: []
  },
  {
    id: 5,
    nombre: 'Edificio 3',
    tipo: 'Edificio',
    descripcion: 'Aulas de segundo año',
    lat: 13.7030,
    lng: -89.2038,
    fotos: [],
    resenas: []
  },
  {
    id: 6,
    nombre: 'Edificio 4',
    tipo: 'Edificio',
    descripcion: 'Aulas de tercer año',
    lat: 13.7027,
    lng: -89.2041,
    fotos: [],
    resenas: []
  },
  {
    id: 7,
    nombre: 'Edificio 5',
    tipo: 'Edificio',
    descripcion: 'Aulas de cuarto año',
    lat: 13.7024,
    lng: -89.2044,
    fotos: [],
    resenas: []
  },
  {
    id: 8,
    nombre: 'Edificio 6',
    tipo: 'Edificio',
    descripcion: 'Aulas de posgrado',
    lat: 13.7021,
    lng: -89.2047,
    fotos: [],
    resenas: []
  },
  {
    id: 9,
    nombre: 'Edificio 7',
    tipo: 'Edificio',
    descripcion: 'Talleres y laboratorios prácticos',
    lat: 13.7018,
    lng: -89.2050,
    fotos: [],
    resenas: []
  },
  {
    id: 10,
    nombre: 'Edificio 8',
    tipo: 'Edificio',
    descripcion: 'Centro de investigaciones',
    lat: 13.7015,
    lng: -89.2053,
    fotos: [],
    resenas: []
  },
  {
    id: 11,
    nombre: 'Magna A',
    tipo: 'Salón',
    descripcion: 'Salón de usos múltiples y conferencias',
    lat: 13.7045,
    lng: -89.2022,
    fotos: [],
    resenas: []
  },
  {
    id: 12,
    nombre: 'Magna B',
    tipo: 'Salón',
    descripcion: 'Eventos académicos y culturales',
    lat: 13.7048,
    lng: -89.2019,
    fotos: [],
    resenas: []
  },
  {
    id: 13,
    nombre: 'Magna C',
    tipo: 'Salón',
    descripcion: 'Ceremonias y graduaciones',
    lat: 13.715020,
    lng: -89.154311,
    fotos: [],
    resenas: []
  },
  {
    id: 14,
    nombre: 'Centro de Ciencias para la Tecnología, Optimización y Profesionalidad',
    tipo: 'Laboratorio',
    descripcion: 'Investigación y desarrollo tecnológico',
    lat: 13.7020,
    lng: -89.2040,
    fotos: [],
    resenas: []
  },
  {
    id: 15,
    nombre: 'Biblioteca',
    tipo: 'Edificio',
    descripcion: 'Área de estudio y consulta',
    lat: 13.7040,
    lng: -89.2025,
    fotos: [],
    resenas: []
  },
  {
    id: 16,
    nombre: 'Oficinas Administrativas',
    tipo: 'Oficina',
    descripcion: 'Registro académico y becas',
    lat: 13.7045,
    lng: -89.2028,
    fotos: [],
    resenas: []
  },
  {
    id: 17,
    nombre: 'Cafetería 1',
    tipo: 'Cafetería',
    descripcion: 'Comida rápida y refrigerios',
    lat: 13.7035,
    lng: -89.2030,
    fotos: [],
    resenas: []
  },
  {
    id: 18,
    nombre: 'Cafetería 2',
    tipo: 'Cafetería',
    descripcion: 'Comedor principal y área de descanso',
    lat: 13.7043,
    lng: -89.2023,
    fotos: [],
    resenas: []
  }
];

// Forzar reinicio de datos (útil para probar)
export const reiniciarDatos = async () => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(datosIniciales));
  return datosIniciales;
};

export const inicializarLugares = async () => {
  const existentes = await AsyncStorage.getItem(STORAGE_KEY);
  if (!existentes) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(datosIniciales));
  }
};

export const obtenerLugares = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  return datosIniciales;
};

export const guardarLugares = async (lugares) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lugares));
};

export const agregarFoto = async (placeId, uri) => {
  const lugares = await obtenerLugares();
  const actualizados = lugares.map(lugar => 
    lugar.id === placeId 
      ? { ...lugar, fotos: [...(lugar.fotos || []), uri] }
      : lugar
  );
  await guardarLugares(actualizados);
};

export const agregarResena = async (placeId, texto) => {
  const lugares = await obtenerLugares();
  const nuevaResena = { texto, fecha: new Date().toLocaleDateString() };
  const actualizados = lugares.map(lugar =>
    lugar.id === placeId
      ? { ...lugar, resenas: [...(lugar.resenas || []), nuevaResena] }
      : lugar
  );
  await guardarLugares(actualizados);
};
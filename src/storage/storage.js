import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "udb_lugares";

// 📌 Datos completos de la Universidad Don Bosco Soyapango - 18 lugares con coordenadas actualizadas
const datosIniciales = [
  {
    id: 1,
    nombre: "Edificio Académico A",
    tipo: "Edificio",
    descripcion: "Aulas de ingeniería y sistemas",
    lat: 13.716048,
    lng: -89.15337,
    fotos: [],
    resenas: [],
  },
  {
    id: 2,
    nombre: "Edificio Académico B",
    tipo: "Edificio",
    descripcion: "Aulas de ciencias y matemáticas",
    lat: 13.715825,
    lng: -89.15333,
    fotos: [],
    resenas: [],
  },
  {
    id: 3,
    nombre: "Edificio Académico C",
    tipo: "Edificio",
    descripcion: "Aulas de idiomas y comunicación",
    lat: 13.715248,
    lng: -89.153233,
    fotos: [],
    resenas: [],
  },
  {
    id: 4,
    nombre: "Edificio 2",
    tipo: "Edificio",
    descripcion: "Aulas de primer año",
    lat: 13.715915,
    lng: -89.154857,
    fotos: [],
    resenas: [],
  },
  {
    id: 5,
    nombre: "Edificio 3",
    tipo: "Edificio",
    descripcion: "Aulas de segundo año",
    lat: 13.715813,
    lng: -89.15509,
    fotos: [],
    resenas: [],
  },
  {
    id: 6,
    nombre: "Edificio 4",
    tipo: "Edificio",
    descripcion: "Aulas de tercer año",
    lat: 13.715484,
    lng: -89.155227,
    fotos: [],
    resenas: [],
  },
  {
    id: 7,
    nombre: "Edificio 5",
    tipo: "Edificio",
    descripcion: "Aulas de cuarto año",
    lat: 13.715052,
    lng: -89.155111,
    fotos: [],
    resenas: [],
  },
  {
    id: 8,
    nombre: "Edificio 6",
    tipo: "Edificio",
    descripcion: "Aulas de posgrado",
    lat: 13.714827,
    lng: -89.155317,
    fotos: [],
    resenas: [],
  },
  {
    id: 9,
    nombre: "Edificio 7",
    tipo: "Edificio",
    descripcion: "Talleres y laboratorios prácticos",
    lat: 13.71451,
    lng: -89.155259,
    fotos: [],
    resenas: [],
  },
  {
    id: 10,
    nombre: "Edificio 8",
    tipo: "Edificio",
    descripcion: "Centro de investigaciones",
    lat: 13.7015, // ← Mantener coordenada original (no proporcionada)
    lng: -89.2053, // ← Mantener coordenada original (no proporcionada)
    fotos: [],
    resenas: [],
  },
  {
    id: 11,
    nombre: "Magna A",
    tipo: "Salón",
    descripcion: "Salón de usos múltiples y conferencias",
    lat: 13.71598,
    lng: -89.153646,
    fotos: [],
    resenas: [],
  },
  {
    id: 12,
    nombre: "Magna B",
    tipo: "Salón",
    descripcion: "Eventos académicos y culturales",
    lat: 13.715712,
    lng: -89.153639,
    fotos: [],
    resenas: [],
  },
  {
    id: 13,
    nombre: "Magna C",
    tipo: "Salón",
    descripcion: "Ceremonias y graduaciones",
    lat: 13.715038,
    lng: -89.154261,
    fotos: [],
    resenas: [],
  },
  {
    id: 14,
    nombre:
      "Centro de Ciencias para la Tecnología, Optimización y Profesionalidad",
    tipo: "Laboratorio",
    descripcion: "Investigación y desarrollo tecnológico",
    lat: 13.715437,
    lng: -89.155818,
    fotos: [],
    resenas: [],
  },
  {
    id: 15,
    nombre: "Biblioteca",
    tipo: "Edificio",
    descripcion: "Área de estudio y consulta",
    lat: 13.716809,
    lng: -89.153561,
    fotos: [],
    resenas: [],
  },
  {
    id: 16,
    nombre: "Oficinas Administrativas",
    tipo: "Oficina",
    descripcion: "Registro académico y becas",
    lat: 13.715483,
    lng: -89.152879,
    fotos: [],
    resenas: [],
  },
  {
    id: 17,
    nombre: "Cafetería 1",
    tipo: "Cafetería",
    descripcion: "Comida rápida y refrigerios",
    lat: 13.715093,
    lng: -89.152754,
    fotos: [],
    resenas: [],
  },
  {
    id: 18,
    nombre: "Cafetería 2",
    tipo: "Cafetería",
    descripcion: "Comedor principal y área de descanso",
    lat: 13.714598,
    lng: -89.155629,
    fotos: [],
    resenas: [],
  },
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
  const actualizados = lugares.map((lugar) =>
    lugar.id === placeId
      ? { ...lugar, fotos: [...(lugar.fotos || []), uri] }
      : lugar,
  );
  await guardarLugares(actualizados);
};

export const agregarResena = async (placeId, texto) => {
  const lugares = await obtenerLugares();
  const nuevaResena = { texto, fecha: new Date().toLocaleDateString() };
  const actualizados = lugares.map((lugar) =>
    lugar.id === placeId
      ? { ...lugar, resenas: [...(lugar.resenas || []), nuevaResena] }
      : lugar,
  );
  await guardarLugares(actualizados);
};

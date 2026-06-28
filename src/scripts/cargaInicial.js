db = db.getSiblingDB("sistemaCine");

const peliculas = [
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b001"),
    titulo: "Inception",
    director: "Christopher Nolan",
    anio: 2010,
    duracion_min: 148,
    generos: ["Ciencia Ficcion", "Thriller"],
    clasificacion: "ATP",
    elenco: [
      { nombre: "Leonardo DiCaprio", rol: "Dom Cobb" },
      { nombre: "Tom Hardy", rol: "Eames" },
    ],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b002"),
    titulo: "Interstellar",
    director: "Christopher Nolan",
    anio: 2014,
    duracion_min: 169,
    generos: ["Ciencia Ficcion", "Drama"],
    clasificacion: "ATP",
    elenco: [{ nombre: "Matthew McConaughey", rol: "Cooper" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b003"),
    titulo: "The Dark Knight",
    director: "Christopher Nolan",
    anio: 2008,
    duracion_min: 152,
    generos: ["Accion", "Drama"],
    clasificacion: "+13",
    elenco: [{ nombre: "Christian Bale", rol: "Batman" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b004"),
    titulo: "Avatar",
    director: "James Cameron",
    anio: 2009,
    duracion_min: 162,
    generos: ["Ciencia Ficcion", "Aventura"],
    clasificacion: "ATP",
    elenco: [{ nombre: "Sam Worthington", rol: "Jake Sully" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b005"),
    titulo: "Titanic",
    director: "James Cameron",
    anio: 1997,
    duracion_min: 194,
    generos: ["Drama", "Romance"],
    clasificacion: "+13",
    elenco: [{ nombre: "Leonardo DiCaprio", rol: "Jack Dawson" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b006"),
    titulo: "Joker",
    director: "Todd Phillips",
    anio: 2019,
    duracion_min: 122,
    generos: ["Drama", "Thriller"],
    clasificacion: "+16",
    elenco: [{ nombre: "Joaquin Phoenix", rol: "Arthur Fleck" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b007"),
    titulo: "The Matrix",
    director: "Wachowski",
    anio: 1999,
    duracion_min: 136,
    generos: ["Accion", "Ciencia Ficcion"],
    clasificacion: "+13",
    elenco: [{ nombre: "Keanu Reeves", rol: "Neo" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b008"),
    titulo: "Gladiator",
    director: "Ridley Scott",
    anio: 2000,
    duracion_min: 155,
    generos: ["Accion", "Drama"],
    clasificacion: "+13",
    elenco: [{ nombre: "Russell Crowe", rol: "Maximus" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b009"),
    titulo: "Top Gun Maverick",
    director: "Joseph Kosinski",
    anio: 2022,
    duracion_min: 130,
    generos: ["Accion"],
    clasificacion: "+13",
    elenco: [{ nombre: "Tom Cruise", rol: "Maverick" }],
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9b010"),
    titulo: "Dune",
    director: "Denis Villeneuve",
    anio: 2021,
    duracion_min: 155,
    generos: ["Ciencia Ficcion"],
    clasificacion: "+13",
    elenco: [{ nombre: "Timothee Chalamet", rol: "Paul Atreides" }],
  },
];

const salas = [
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9c001"),
    numero: 1,
    capacidad: 80,
    tipo: "2D",
    activa: true,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9c002"),
    numero: 2,
    capacidad: 120,
    tipo: "3D",
    activa: true,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9c003"),
    numero: 3,
    capacidad: 150,
    tipo: "IMAX",
    activa: true,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9c004"),
    numero: 4,
    capacidad: 60,
    tipo: "2D",
    activa: true,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9c005"),
    numero: 5,
    capacidad: 90,
    tipo: "3D",
    activa: false,
  },
];

const funciones = [
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9d001"),
    id_pelicula: ObjectId("64a1f2e3b4c5d6e7f8a9b001"),
    id_sala: ObjectId("64a1f2e3b4c5d6e7f8a9c003"),
    fecha: ISODate("2026-07-01"),
    hora: "20:00",
    precio: 7000,
    asientos_disponibles: 35,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9d002"),
    id_pelicula: ObjectId("64a1f2e3b4c5d6e7f8a9b002"),
    id_sala: ObjectId("64a1f2e3b4c5d6e7f8a9c003"),
    fecha: ISODate("2026-07-01"),
    hora: "22:30",
    precio: 7500,
    asientos_disponibles: 20,
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9d003"),
    id_pelicula: ObjectId("64a1f2e3b4c5d6e7f8a9b010"),
    id_sala: ObjectId("64a1f2e3b4c5d6e7f8a9c002"),
    fecha: ISODate("2026-07-02"),
    hora: "19:00",
    precio: 6500,
    asientos_disponibles: 40,
  },
];

const reservas = [
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9e001"),
    id_funcion: ObjectId("64a1f2e3b4c5d6e7f8a9d001"),
    asientos: ["A1", "A2"],
    cantidad: 2,
    total_pagado: 14000,
    estado: "confirmada",
    fecha_reserva: ISODate("2026-06-25T12:00:00Z"),
    persona: {
      nombre: "Juan Perez",
      email: "juan@mail.com",
      telefono: "1122334455",
    },
  },
  {
    _id: ObjectId("64a1f2e3b4c5d6e7f8a9e002"),
    id_funcion: ObjectId("64a1f2e3b4c5d6e7f8a9d001"),
    asientos: ["B4", "B5", "B6"],
    cantidad: 3,
    total_pagado: 21000,
    estado: "confirmada",
    fecha_reserva: ISODate("2026-06-26T14:00:00Z"),
    persona: {
      nombre: "Maria Gomez",
      email: "maria@mail.com",
      telefono: "1144556677",
    },
  },
];

print("Sistema cine - colecciones previas, eliminadas");
db.reservas.drop();
db.funciones.drop();
db.salas.drop();
db.peliculas.drop();

db.peliculas.insertMany(peliculas);
db.salas.insertMany(salas);
db.funciones.insertMany(funciones);
db.reservas.insertMany(reservas);

print("Sistema cine - colecciones cargadas exitosamente");

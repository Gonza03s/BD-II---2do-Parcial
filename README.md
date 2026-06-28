# Sistema de Cine — MVP con MongoDB y Node.js + Express

Proyecto desarrollado para el Parcial 2 de Bases de Datos 2 — UTN Avellaneda (2026).

---

## ¿Qué hace el programa?

El sistema implementa una API REST mínima que se conecta a una base de datos MongoDB con información de un cine y expone los resultados de consultas de agregación a través de endpoints HTTP.

El proyecto está dividido en dos capas:

- **MongoDB / mongosh:** carga de datos y definición de las consultas de agregación.
- **Node.js + Express:** servidor HTTP que ejecuta esas mismas consultas a través del driver oficial de MongoDB y devuelve los resultados en formato JSON al acceder a cada ruta desde el navegador.

---

## Requisitos previos

- [MongoDB Server](https://www.mongodb.com/try/download/community) instalado y corriendo localmente.
- [mongosh](https://www.mongodb.com/try/download/shell) instalado.
- [Node.js](https://nodejs.org/) instalado (v18 o superior recomendado).

---

## Cómo ejecutarlo

### 1. Cargar los datos en MongoDB

Desde la terminal, usando `mongosh`:

```bash
# 1. Cargar la estructura e insertar los datos de prueba
mongosh
load("src\\scripts\\cargaInicial.js")

# 2. Cargar las consultas de agregación
load("src\\consultas\\pipeline.js")
```

### 2. Instalar dependencias de Node.js

```bash
npm install
```

### 3. Iniciar el servidor

```bash
npm start
```

El servidor queda corriendo en `http://localhost:3000`.

### 4. Acceder a los endpoints

Abrí el navegador e ingresá las rutas definidas en `app.js`:

| Ruta | Descripción |
|---|---|
| `GET /peliculas-genero` | Películas agrupadas por género |
| `GET /funciones-pelicula` | Funciones agrupadas por película |
| `GET /promedio-entradas` | Promedio de entradas por función |
| `GET /participacion-actores` | Participación de actores en películas |
| `GET /` | Ruta raíz — confirmación de que el servidor está corriendo |

---

## Descripción de las colecciones y estructura del modelo

El sistema está compuesto por cuatro colecciones: `peliculas`, `salas`, `funciones` y `reservas`.

### `peliculas`
Entidad independiente. Almacena el contenido cinematográfico con su elenco embebido.

```js
{
  _id: ObjectId("64a1f2e3b4c5d6e7f8a9b0c1"),
  titulo: "Inception",
  director: "Christopher Nolan",
  anio: 2010,
  duracion_min: 148,
  generos: ["Ciencia Ficción", "Thriller"],
  clasificacion: "ATP",
  elenco: [
    { nombre: "Leonardo DiCaprio", rol: "Dom Cobb" },
    { nombre: "Elliot Page",       rol: "Ariadne"  },
    { nombre: "Tom Hardy",         rol: "Eames"    }
  ]
}
```

### `salas`
Entidad independiente. Representa los espacios físicos del cine.

```js
{
  _id: ObjectId("64a1f2e3b4c5d6e7f8a9b0c2"),
  numero: 3,
  capacidad: 120,
  tipo: "3D",
  activa: true
}
```

### `funciones`
Nexo central del modelo. Vincula una película con una sala en un horario determinado, referenciando a ambas entidades.

```js
{
  _id: ObjectId("64a1f2e3b4c5d6e7f8a9b0c3"),
  id_pelicula: ObjectId("64a1f2e3b4c5d6e7f8a9b0c1"),  // → ref a peliculas
  id_sala:     ObjectId("64a1f2e3b4c5d6e7f8a9b0c2"),  // → ref a salas
  fecha:       ISODate("2026-06-20"),
  hora:        "21:00",
  precio:      3500,
  asientos_disponibles: 85
}
```

### `reservas`
Vinculada a `funciones` por referencia. Los datos de la persona están embebidos como subdocumento.

```js
{
  _id: ObjectId("64a1f2e3b4c5d6e7f8a9b0c4"),
  id_funcion: ObjectId("64a1f2e3b4c5d6e7f8a9b0c3"),  // → ref a funciones
  asientos: ["F5", "F6"],
  cantidad: 2,
  total_pagado: 7000,
  estado: "confirmada",
  fecha_reserva: ISODate("2026-06-18T10:30:00Z"),
  persona: {
    nombre: "Gonzalo Pérez",
    email:  "gonza@mail.com",
    telefono: "11-4567-8901"
  }
}
```

---

## Justificación de las decisiones de diseño

### Referencing — `funciones` como nexo

`peliculas` y `salas` son entidades independientes: una película existe con independencia de en qué sala se proyecta, y una sala existe con independencia de qué película alberga. Lo que las une es el evento de proyección, modelado como `funciones`.

Por eso `funciones` guarda referencias (`ObjectId`) hacia `peliculas` y `salas` en lugar de duplicar sus datos. Si el título de una película cambia, se actualiza en un solo lugar. Si una sala cambia de capacidad, ídem. Esta decisión evita inconsistencias y mantiene la consistencia de los datos centralizada.

### Referencing — `reservas` → `funciones`

Una función puede tener muchas reservas (una por cada persona que compra entrada), y cada reserva necesita saber a qué función pertenece. La referencia `id_funcion` dentro de `reservas` modela esta relación 1 a muchos sin duplicar los datos de la función en cada reserva.

### Embedding — `persona` dentro de `reservas`

En este sistema no existe un registro de usuarios ni historial de compras: la persona solo existe en el contexto de su reserva. Crearle una colección separada agregaría complejidad innecesaria y requeriría un `$lookup` adicional en cada consulta, por lo que se optó por embeber sus datos directamente en el documento de reserva.

### Embedding — `elenco` dentro de `peliculas`

Los actores de una película siempre se consultan junto con ella y no tienen identidad propia fuera de ese contexto en este sistema. Embeber el elenco como array de subdocumentos permite traer toda la información de una película en una sola operación.

---

## Tecnologías utilizadas

- [MongoDB](https://www.mongodb.com/) — base de datos NoSQL orientada a documentos
- [mongosh](https://www.mongodb.com/try/download/shell) — shell de MongoDB para carga de datos y pruebas
- [Node.js](https://nodejs.org/) — entorno de ejecución de JavaScript
- [Express](https://expressjs.com/) — framework para el servidor HTTP
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/) — conexión entre Node.js y MongoDB
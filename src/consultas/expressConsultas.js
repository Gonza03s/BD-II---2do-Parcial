import { conectarDB } from "../config/conexionMongo.js";

export async function obtenerPeliculasPorGenero() {
  const db = await conectarDB();

  const resultado = await db
    .collection("peliculas")
    .aggregate([
      { $unwind: "$generos" },
      {
        $group: {
          _id: "$generos",
          peliculas: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          peliculas: 1,
          genero: "$_id",
        },
      },
      {
        $sort: {
          peliculas: 1,
        },
      },
    ])
    .toArray();

  return resultado;
}

export async function obtenerFuncionesPorPelicula() {
  const db = await conectarDB();

  const resultado = db
    .collection("funciones")
    .aggregate([
      {
        $lookup: {
          from: "peliculas",
          localField: "id_pelicula",
          foreignField: "_id",
          as: "peliculas",
        },
      },
      { $unwind: "$peliculas" },
      { $group: { _id: "$peliculas.titulo", cantidadFunciones: { $sum: 1 } } },
      {
        $project: {
          _id: 0,
          cantidadFunciones: 1,
          nombrePelicula: "$_id",
        },
      },
    ])
    .toArray();

  return resultado;
}

export async function obtenerPromedioEntradas() {
  const db = await conectarDB();

  const resultado = db
    .collection("reservas")
    .aggregate([
      { $group: { _id: "$cantidad", promedioEntradas: { $avg: "$cantidad" } } },
      { $project: { _id: 0, cantidadEntradas: "$_id", promedioEntradas: 1 } },
    ])
    .toArray();

  return resultado;
}

export async function obtenerParticipacionActores() {
  const db = await conectarDB();

  const resultado = db
    .collection("peliculas")
    .aggregate([
      { $unwind: "$elenco" },
      { $group: { _id: "$elenco.nombre", apariciones: { $sum: 1 } } },
      { $project: { _id: 0, nombreActor: "$_id", apariciones: 1 } },
      { $sort: { apariciones: -1 } },
    ])
    .toArray();

  return resultado;
}

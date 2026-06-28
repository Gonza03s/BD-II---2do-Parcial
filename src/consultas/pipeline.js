db = db.getSiblingDB("sistemaCine");

print("\n1. Cuantas peliculas hay por genero?\n");

db.peliculas.aggregate([
    { $unwind: "$generos" },
    { $group: { _id: "$generos", peliculas: { $sum: 1 } } },
    { $project: { _id: 0, peliculas: 1, genero: "$_id" } },
    { $sort: { peliculas: 1 } },
  ]).forEach((elemento) => print(elemento));

print("\n2. Cuantas funciones tiene cada pelicula?\n");

db.funciones.aggregate([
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
  ]).forEach((elemento) => print(elemento));

print("\n3. cual es el promedio de entradas compradas por reserva?\n");

db.reservas.aggregate([
    { $group: { _id: "$cantidad", promedioEntradas: { $avg: "$cantidad" } } },
    { $project: { _id: 0, cantidadEntradas: "$_id", promedioEntradas: 1 } },
  ]).forEach((elemento) => print(elemento));

print("\n4. Que actores aparecen en mas peliculas?\n");

db.peliculas.aggregate([
  { $unwind: "$elenco" },
  { $group: { _id: "$elenco.nombre", apariciones: { $sum: 1 } } },
  { $project: { _id: 0, nombreActor: "$_id", apariciones: 1 } },
  { $sort: { apariciones: -1 } },
]).forEach((elemento) => print(elemento));


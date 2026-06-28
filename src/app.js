import express from "express";
import {
  obtenerPeliculasPorGenero,
  obtenerFuncionesPorPelicula,
  obtenerPromedioEntradas,
  obtenerParticipacionActores,
} from "./consultas/expressConsultas.js";

const app = express();
const PUERTO = 3000;

app.get("/peliculas-genero", async (req, res) => {
  const resultado = await obtenerPeliculasPorGenero();
  res.json(resultado);
});

app.get("/funciones-pelicula", async (req, res) => {
  const resultado = await obtenerFuncionesPorPelicula();
  res.json(resultado);
});

app.get("/promedio-entradas", async (req, res) => {
  const resultado = await obtenerPromedioEntradas();
  res.json(resultado);
});

app.get("/participacion-actores", async (req, res) => {
  const resultado = await obtenerParticipacionActores();
  res.json(resultado);
});

app.use("/", (req, res) => {
  //ruta descarte
  res.send("Parcial BD - II");
});

app.listen(PUERTO, () =>
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`),
);

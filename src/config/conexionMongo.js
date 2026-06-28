import { MongoClient } from "mongodb";

const URI = "mongodb://localhost:27017";
const cliente = new MongoClient(URI);

export async function conectarDB() {
  await cliente.connect();

  return cliente.db("sistemaCine");
}

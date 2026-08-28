// Se carga antes que los archivos de test (ver .mocharc.json -> "require").
// Fuerza NODE_ENV=test para que src/app.js no levante el servidor real
// ni se conecte a la base de datos de desarrollo/producción.
process.env.NODE_ENV = "test";

if (!process.env.MONGO_URI_TEST) {
    process.env.MONGO_URI_TEST = "mongodb://127.0.0.1:27018/adoptme-test";
}

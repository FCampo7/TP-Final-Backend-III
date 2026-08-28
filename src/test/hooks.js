// Root hooks de Mocha (ver .mocharc.json -> "require").
// Abre una única conexión a Mongo para toda la corrida de tests y la cierra al final,
// en vez de que cada archivo de test conecte/desconecte por su cuenta.
import mongoose from "mongoose";

export const mochaHooks = {
    async beforeAll() {
        await mongoose.connect(process.env.MONGO_URI_TEST);
    },
    async afterAll() {
        await mongoose.connection.close();
    }
};

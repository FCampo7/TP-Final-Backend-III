import swaggerJSDoc from "swagger-jsdoc";
import { __dirname } from "../utils.js";

const swaggerOptions = {
    definition: {
        openapi: "3.0.1",
        info: {
            title: "Documentación API - Proyecto Final Backend III",
            version: "1.0.0",
            description: "Documentación de la API del proyecto (AdoptMe). Módulo Users documentado con Swagger."
        }
    },
    apis: [`${__dirname}/routers/*.js`]
};

const swaggerSpecs = swaggerJSDoc(swaggerOptions);

export default swaggerSpecs;

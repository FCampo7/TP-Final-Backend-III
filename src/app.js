import express from "express";
import { __dirname } from "./utils.js";
import handlebars from "express-handlebars";
import swaggerUiExpress from "swagger-ui-express";
import viewsRouter from "./routers/views.routes.js";
import sessionsRouter from "./routers/sessions.routes.js";
import usersRouter from "./routers/users.routes.js";
import petsRouter from "./routers/pets.routes.js";
import mocksRouter from "./routers/mocks.routes.js";
import adoptionRouter from "./routers/adoption.router.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";
import initializePassport from "./config/passport.config.js";
import config from "./config/config.js";
import swaggerSpecs from "./config/swagger.config.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.use("/", viewsRouter);
app.use("/api/docs", swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerSpecs));

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/mocks", mocksRouter);
app.use("/api/adoptions", adoptionRouter);

// En modo test, el archivo de tests es quien controla la conexión a Mongo
// y no necesitamos levantar un puerto real (supertest usa la app directamente).
if (process.env.NODE_ENV !== "test") {
    app.listen(config.port, () => {
        console.log(`server escuchando en ${config.port}`);
        mongoose
            .connect(config.mongoUri)
            .then(() => console.log("conectado a DB"));
    });
}

export default app;

import { expect } from "chai";
import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import petModel from "../model/petModel.js";

describe("Router: /api/pets", function () {
    let testPet;

    beforeEach(async function () {
        testPet = await petModel.create({
            name: "PetsRouterTestPet",
            specie: "dog",
            adopted: false,
            owner: null
        });
    });

    afterEach(async function () {
        await petModel.deleteMany({ name: /PetsRouterTestPet/ });
    });

    describe("GET /api/pets", function () {
        it("debe responder 200 con el listado de mascotas", async function () {
            const res = await request(app).get("/api/pets");

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.be.an("array");
        });
    });

    describe("GET /api/pets/:pid", function () {
        it("debe responder 200 con la mascota cuando el id existe", async function () {
            const res = await request(app).get(`/api/pets/${testPet._id}`);

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload._id).to.equal(testPet._id.toString());
        });

        it("debe responder 404 cuando el id es válido pero no existe", async function () {
            const fakeId = new mongoose.Types.ObjectId();

            const res = await request(app).get(`/api/pets/${fakeId}`);

            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder error cuando el id no es un ObjectId válido", async function () {
            const res = await request(app).get("/api/pets/id-invalido");

            expect(res.status).to.equal(500);
            expect(res.body.status).to.equal("error");
        });
    });

    describe("POST /api/pets", function () {
        it("debe crear una mascota y responder 201", async function () {
            const res = await request(app)
                .post("/api/pets")
                .send({ name: "PetsRouterTestPet", specie: "cat", birthDate: "2020-01-01" });

            expect(res.status).to.equal(201);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload.name).to.equal("PetsRouterTestPet");
            expect(res.body.payload.specie).to.equal("cat");
        });

        it("debe responder 400 cuando faltan campos obligatorios", async function () {
            const res = await request(app)
                .post("/api/pets")
                .send({ name: "PetsRouterTestPet" }); // falta specie

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });
    });
});

import { expect } from "chai";
import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import userModel from "../model/userModel.js";
import petModel from "../model/petModel.js";
import adoptionModel from "../model/adoptionModel.js";
import { createHash } from "../utils.js";

describe("Router: /api/adoptions", function () {
    let testUser;
    let testPet;
    let adoptedPet; // mascota que quedará adoptada para probar el caso "ya adoptada"

    after(async function () {
        await userModel.deleteMany({ email: /adoption-test/ });
        await petModel.deleteMany({ name: /AdoptionTestPet/ });
        await adoptionModel.deleteMany({});
    });

    beforeEach(async function () {
        testUser = await userModel.create({
            first_name: "Test",
            last_name: "Adoption",
            email: `adoption-test-${Date.now()}-${Math.random()}@coder.com`,
            age: 30,
            password: createHash("coder123"),
            role: "user",
            pets: []
        });

        testPet = await petModel.create({
            name: "AdoptionTestPet",
            specie: "dog",
            adopted: false,
            owner: null
        });

        adoptedPet = await petModel.create({
            name: "AdoptionTestPet",
            specie: "cat",
            adopted: true,
            owner: testUser._id
        });
    });

    afterEach(async function () {
        await userModel.deleteMany({ _id: testUser?._id });
        await petModel.deleteMany({ _id: { $in: [testPet?._id, adoptedPet?._id] } });
    });

    describe("GET /api/adoptions", function () {
        it("debe responder 200 con el listado de adopciones", async function () {
            const res = await request(app).get("/api/adoptions");

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.be.an("array");
        });
    });

    describe("GET /api/adoptions/:aid", function () {
        it("debe responder 200 con la adopción cuando el id existe", async function () {
            const adoption = await adoptionModel.create({ owner: testUser._id, pet: testPet._id });

            const res = await request(app).get(`/api/adoptions/${adoption._id}`);

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload._id).to.equal(adoption._id.toString());
        });

        it("debe responder 404 cuando el id es válido pero no existe", async function () {
            const fakeId = new mongoose.Types.ObjectId();

            const res = await request(app).get(`/api/adoptions/${fakeId}`);

            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 400 cuando el id no es un ObjectId válido", async function () {
            const res = await request(app).get("/api/adoptions/id-invalido");

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });
    });

    describe("POST /api/adoptions/:uid/:pid", function () {
        it("debe crear la adopción, marcar la mascota como adoptada y asociarla al usuario (201)", async function () {
            const res = await request(app).post(`/api/adoptions/${testUser._id}/${testPet._id}`);

            expect(res.status).to.equal(201);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload.owner.toString()).to.equal(testUser._id.toString());
            expect(res.body.payload.pet.toString()).to.equal(testPet._id.toString());

            const updatedPet = await petModel.findById(testPet._id);
            expect(updatedPet.adopted).to.equal(true);
            expect(updatedPet.owner.toString()).to.equal(testUser._id.toString());

            const updatedUser = await userModel.findById(testUser._id);
            expect(updatedUser.pets.map(String)).to.include(testPet._id.toString());
        });

        it("debe responder 404 cuando el usuario no existe", async function () {
            const fakeUserId = new mongoose.Types.ObjectId();

            const res = await request(app).post(`/api/adoptions/${fakeUserId}/${testPet._id}`);

            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 404 cuando la mascota no existe", async function () {
            const fakePetId = new mongoose.Types.ObjectId();

            const res = await request(app).post(`/api/adoptions/${testUser._id}/${fakePetId}`);

            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 400 cuando los ids no son ObjectId válidos", async function () {
            const res = await request(app).post("/api/adoptions/id-invalido/otro-invalido");

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 400 cuando la mascota ya fue adoptada", async function () {
            const res = await request(app).post(`/api/adoptions/${testUser._id}/${adoptedPet._id}`);

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });
    });
});

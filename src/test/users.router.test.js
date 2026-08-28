import { expect } from "chai";
import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import userModel from "../model/userModel.js";
import { createHash } from "../utils.js";

describe("Router: /api/users", function () {
    let testUser;

    beforeEach(async function () {
        testUser = await userModel.create({
            first_name: "Test",
            last_name: "User",
            email: `users-test-${Date.now()}-${Math.random()}@coder.com`,
            age: 25,
            password: createHash("coder123"),
            role: "user",
            pets: []
        });
    });

    afterEach(async function () {
        await userModel.deleteMany({ _id: testUser?._id });
    });

    describe("GET /api/users", function () {
        it("debe responder 200 con el listado de usuarios sin exponer la contraseña", async function () {
            const res = await request(app).get("/api/users");

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.be.an("array");

            const found = res.body.payload.find((u) => u.id === testUser._id.toString());
            expect(found).to.exist;
            expect(found).to.not.have.property("password");
        });
    });

    describe("GET /api/users/:uid", function () {
        it("debe responder 200 con el usuario cuando el id existe", async function () {
            const res = await request(app).get(`/api/users/${testUser._id}`);

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload.id).to.equal(testUser._id.toString());
            expect(res.body.payload.email).to.equal(testUser.email);
            expect(res.body.payload).to.not.have.property("password");
        });

        it("debe responder 404 cuando el id es válido pero no existe", async function () {
            const fakeId = new mongoose.Types.ObjectId();

            const res = await request(app).get(`/api/users/${fakeId}`);

            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder error cuando el id no es un ObjectId válido", async function () {
            const res = await request(app).get("/api/users/id-invalido");

            // El router no valida el formato del id antes de consultar Mongo:
            // Mongoose lanza un CastError que el controller responde como 500.
            expect(res.status).to.equal(500);
            expect(res.body.status).to.equal("error");
        });
    });
});

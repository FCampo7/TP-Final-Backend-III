import { expect } from "chai";
import request from "supertest";
import app from "../app.js";
import userModel from "../model/userModel.js";
import petModel from "../model/petModel.js";

describe("Router: /api/mocks", function () {
    describe("GET /api/mocks/mockingpets", function () {
        it("debe responder 200 con 100 mascotas generadas (sin persistir en DB)", async function () {
            const res = await request(app).get("/api/mocks/mockingpets");

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.have.lengthOf(100);
            expect(res.body.payload[0]).to.have.property("specie");
        });
    });

    describe("GET /api/mocks/mockingusers", function () {
        it("debe responder 200 con 50 usuarios generados (sin persistir en DB)", async function () {
            const res = await request(app).get("/api/mocks/mockingusers");

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.have.lengthOf(50);
            expect(res.body.payload[0]).to.have.property("email");
        });
    });

    describe("POST /api/mocks/generateData", function () {
        it("debe insertar la cantidad de usuarios y mascotas indicada y responder 201", async function () {
            const res = await request(app)
                .post("/api/mocks/generateData")
                .send({ users: 2, pets: 3 });

            expect(res.status).to.equal(201);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload.users).to.have.lengthOf(2);
            expect(res.body.payload.pets).to.have.lengthOf(3);

            const insertedIds = res.body.payload.users.map((u) => u._id);
            const found = await userModel.find({ _id: { $in: insertedIds } });
            expect(found).to.have.lengthOf(2);

            await userModel.deleteMany({ _id: { $in: insertedIds } });
            await petModel.deleteMany({ _id: { $in: res.body.payload.pets.map((p) => p._id) } });
        });

        it("debe responder 400 cuando no se indica 'users' ni 'pets'", async function () {
            const res = await request(app).post("/api/mocks/generateData").send({});

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });
    });
});

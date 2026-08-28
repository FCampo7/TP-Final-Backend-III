import { expect } from "chai";
import request from "supertest";
import app from "../app.js";
import userModel from "../model/userModel.js";
import { createHash } from "../utils.js";

describe("Router: /api/sessions", function () {
    afterEach(async function () {
        await userModel.deleteMany({ email: /sessions-test/ });
    });

    describe("POST /api/sessions/register", function () {
        it("debe registrar un usuario y responder 200 con su DTO", async function () {
            const res = await request(app).post("/api/sessions/register").send({
                first_name: "Test",
                last_name: "Sessions",
                email: `sessions-test-register-${Date.now()}@coder.com`,
                age: 28,
                password: "coder123"
            });

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload).to.not.have.property("password");
        });

        it("debe responder 400 cuando faltan campos obligatorios", async function () {
            const res = await request(app).post("/api/sessions/register").send({
                email: `sessions-test-incompleto-${Date.now()}@coder.com`
            });

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 400 cuando el email ya está registrado", async function () {
            const email = `sessions-test-duplicado-${Date.now()}@coder.com`;
            const payload = { first_name: "Test", last_name: "Sessions", email, age: 28, password: "coder123" };

            await request(app).post("/api/sessions/register").send(payload);
            const res = await request(app).post("/api/sessions/register").send(payload);

            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal("error");
        });
    });

    describe("POST /api/sessions/login", function () {
        let user;
        const plainPassword = "coder123";

        beforeEach(async function () {
            user = await userModel.create({
                first_name: "Test",
                last_name: "Sessions",
                email: `sessions-test-login-${Date.now()}-${Math.random()}@coder.com`,
                age: 28,
                password: createHash(plainPassword),
                role: "user",
                pets: []
            });
        });

        it("debe loguear con credenciales correctas y responder 200 con token y cookie", async function () {
            const res = await request(app)
                .post("/api/sessions/login")
                .send({ email: user.email, password: plainPassword });

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.token).to.be.a("string");
            expect(res.headers["set-cookie"].some((c) => c.startsWith("jwtCookie="))).to.equal(true);
        });

        it("debe responder 401 con contraseña incorrecta", async function () {
            const res = await request(app)
                .post("/api/sessions/login")
                .send({ email: user.email, password: "incorrecta" });

            expect(res.status).to.equal(401);
            expect(res.body.status).to.equal("error");
        });

        it("debe responder 401 con email inexistente", async function () {
            const res = await request(app)
                .post("/api/sessions/login")
                .send({ email: "no-existe-sessions-test@coder.com", password: plainPassword });

            expect(res.status).to.equal(401);
            expect(res.body.status).to.equal("error");
        });
    });

    describe("GET /api/sessions/current", function () {
        it("debe responder 200 con el usuario logueado cuando la cookie es válida", async function () {
            const email = `sessions-test-current-${Date.now()}@coder.com`;
            await request(app).post("/api/sessions/register").send({
                first_name: "Test",
                last_name: "Sessions",
                email,
                age: 28,
                password: "coder123"
            });

            const loginRes = await request(app)
                .post("/api/sessions/login")
                .send({ email, password: "coder123" });

            const cookie = loginRes.headers["set-cookie"];

            const res = await request(app).get("/api/sessions/current").set("Cookie", cookie);

            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal("success");
            expect(res.body.payload.email).to.equal(email);
        });

        it("debe responder 401 sin cookie de autenticación", async function () {
            const res = await request(app).get("/api/sessions/current");

            expect(res.status).to.equal(401);
        });
    });

    describe("POST /api/sessions/forgot-password", function () {
        it("debe responder 200 con mensaje genérico aunque el email no exista (no revela info)", async function () {
            const res = await request(app)
                .post("/api/sessions/forgot-password")
                .send({ email: "no-existe-sessions-test@coder.com" });

            expect(res.status).to.equal(200);
            expect(res.body.message).to.be.a("string");
        });
    });

    describe("POST /api/sessions/reset-password/:token", function () {
        it("debe responder 400 cuando el token es inválido o expiró", async function () {
            const res = await request(app)
                .post("/api/sessions/reset-password/token-invalido")
                .send({ newPassword: "nuevaPassword123" });

            expect(res.status).to.equal(400);
        });

        it("debe responder 400 cuando la nueva contraseña es igual a la anterior", async function () {
            const token = `reset-token-${Date.now()}`;
            const user = await userModel.create({
                first_name: "Test",
                last_name: "Sessions",
                email: `sessions-test-reset-igual-${Date.now()}@coder.com`,
                age: 28,
                password: createHash("coder123"),
                role: "user",
                pets: [],
                resetPasswordToken: token,
                resetPasswordExpires: Date.now() + 3600000
            });

            const res = await request(app)
                .post(`/api/sessions/reset-password/${token}`)
                .send({ newPassword: "coder123" });

            expect(res.status).to.equal(400);

            await userModel.deleteOne({ _id: user._id });
        });

        it("debe restablecer la contraseña y responder 200 con un token válido", async function () {
            const token = `reset-token-${Date.now()}-${Math.random()}`;
            const user = await userModel.create({
                first_name: "Test",
                last_name: "Sessions",
                email: `sessions-test-reset-ok-${Date.now()}@coder.com`,
                age: 28,
                password: createHash("coder123"),
                role: "user",
                pets: [],
                resetPasswordToken: token,
                resetPasswordExpires: Date.now() + 3600000
            });

            const res = await request(app)
                .post(`/api/sessions/reset-password/${token}`)
                .send({ newPassword: "nuevaPassword123" });

            expect(res.status).to.equal(200);

            const updatedUser = await userModel.findById(user._id);
            expect(updatedUser.resetPasswordToken).to.not.equal(token);

            await userModel.deleteOne({ _id: user._id });
        });
    });
});

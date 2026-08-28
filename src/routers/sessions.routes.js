import { Router } from "express";
import { authenticateJWT } from "../middlewares/auth.middleware.js";
import {
    register,
    login,
    current,
    forgotPassword,
    resetPassword
} from "../controllers/session.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     cookieAuth:
 *       type: apiKey
 *       in: cookie
 *       name: jwtCookie
 *   schemas:
 *     RegisterInput:
 *       type: object
 *       required:
 *         - first_name
 *         - last_name
 *         - email
 *         - age
 *         - password
 *       properties:
 *         first_name:
 *           type: string
 *           example: Juan
 *         last_name:
 *           type: string
 *           example: Perez
 *         email:
 *           type: string
 *           example: juan.perez@coder.com
 *         age:
 *           type: number
 *           example: 28
 *         password:
 *           type: string
 *           example: coder123
 *         role:
 *           type: string
 *           enum: [user, admin]
 *           example: user
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: juan.perez@coder.com
 *         password:
 *           type: string
 *           example: coder123
 */

/**
 * @swagger
 * tags:
 *   name: Sessions
 *   description: Endpoints de autenticación y gestión de sesión
 */

/**
 * @swagger
 * /api/sessions/register:
 *   post:
 *     summary: Registra un nuevo usuario
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterInput'
 *     responses:
 *       200:
 *         description: Usuario registrado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Faltan datos obligatorios, o el usuario ya existe
 *       500:
 *         description: Error interno del servidor
 */
router.post("/register", register);

/**
 * @swagger
 * /api/sessions/login:
 *   post:
 *     summary: Inicia sesión y devuelve un JWT (también seteado como cookie httpOnly)
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Login exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Logged in successfully
 *                 token:
 *                   type: string
 *       401:
 *         description: Credenciales incorrectas
 *       500:
 *         description: Error interno del servidor
 */
router.post("/login", login);

/**
 * @swagger
 * /api/sessions/current:
 *   get:
 *     summary: Devuelve los datos del usuario autenticado actualmente
 *     tags: [Sessions]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Usuario actual
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         description: No autenticado (falta o es inválida la cookie jwtCookie)
 */
// El controller de current ahora usa UserDTO para no enviar data sensible
router.get("/current", authenticateJWT, current);

/**
 * @swagger
 * /api/sessions/forgot-password:
 *   post:
 *     summary: Solicita el envío de un correo de recuperación de contraseña
 *     description: Por seguridad, siempre responde 200 con un mensaje genérico, exista o no el email.
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: juan.perez@coder.com
 *     responses:
 *       200:
 *         description: Correo de recuperación enviado (o mensaje genérico si el email no existe)
 *       500:
 *         description: Error al procesar la solicitud
 */
// Flujo de recuperación de contraseña
router.post("/forgot-password", forgotPassword);

/**
 * @swagger
 * /api/sessions/reset-password/{token}:
 *   post:
 *     summary: Restablece la contraseña usando el token enviado por correo
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Token de recuperación de contraseña
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newPassword
 *             properties:
 *               newPassword:
 *                 type: string
 *                 example: nuevaPassword123
 *     responses:
 *       200:
 *         description: Contraseña actualizada con éxito
 *       400:
 *         description: Token inválido/expirado, o la nueva contraseña es igual a la anterior
 *       500:
 *         description: Error al restablecer la contraseña
 */
router.post("/reset-password/:token", resetPassword);

export default router;

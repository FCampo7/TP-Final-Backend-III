import { Router } from "express";
import { getUsers, getUserById } from "../controllers/user.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: ID autogenerado de Mongo
 *           example: 64f1a2b3c4d5e6f7a8b9c0d1
 *         first_name:
 *           type: string
 *           example: Juan
 *         last_name:
 *           type: string
 *           example: Perez
 *         email:
 *           type: string
 *           example: juan.perez@coder.com
 *         role:
 *           type: string
 *           enum: [user, admin]
 *           example: user
 *         pets:
 *           type: array
 *           description: IDs de las mascotas asociadas al usuario
 *           items:
 *             type: string
 *     UserNotFound:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: error
 *         error:
 *           type: string
 *           example: Usuario no encontrado
 */

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Endpoints para la gestión de usuarios
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtiene el listado completo de usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Listado de usuarios obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", getUsers);

/**
 * @swagger
 * /api/users/{uid}:
 *   get:
 *     summary: Obtiene un usuario por su ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de Mongo del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado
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
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserNotFound'
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:uid", getUserById);

export default router;

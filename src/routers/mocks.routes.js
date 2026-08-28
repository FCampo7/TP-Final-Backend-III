import { Router } from "express";
import {
    mockingPets,
    mockingUsers,
    generateData
} from "../controllers/mock.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Mocks
 *   description: Endpoints para generación de datos de prueba
 */

/**
 * @swagger
 * /api/mocks/mockingpets:
 *   get:
 *     summary: Genera 100 mascotas de prueba (no se persisten en la base de datos)
 *     tags: [Mocks]
 *     responses:
 *       200:
 *         description: Mascotas generadas exitosamente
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
 *                     $ref: '#/components/schemas/Pet'
 */
router.get("/mockingpets", mockingPets);

/**
 * @swagger
 * /api/mocks/mockingusers:
 *   get:
 *     summary: Genera 50 usuarios de prueba (no se persisten en la base de datos)
 *     tags: [Mocks]
 *     responses:
 *       200:
 *         description: Usuarios generados exitosamente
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
 */
router.get("/mockingusers", mockingUsers);

/**
 * @swagger
 * /api/mocks/generateData:
 *   post:
 *     summary: Genera e inserta usuarios y/o mascotas de prueba en la base de datos
 *     tags: [Mocks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               users:
 *                 type: number
 *                 description: Cantidad de usuarios a generar e insertar
 *                 example: 10
 *               pets:
 *                 type: number
 *                 description: Cantidad de mascotas a generar e insertar
 *                 example: 10
 *     responses:
 *       201:
 *         description: Datos insertados exitosamente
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
 *                   example: Se insertaron 10 usuarios y 10 mascotas
 *                 payload:
 *                   type: object
 *                   properties:
 *                     users:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/User'
 *                     pets:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Pet'
 *       400:
 *         description: Debe indicar al menos 'users' o 'pets' mayor a 0
 *       500:
 *         description: Error interno del servidor
 */
router.post("/generateData", generateData);

export default router;

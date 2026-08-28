import { Router } from "express";
import {
    getAllAdoptions,
    getAdoption,
    createAdoption
} from "../controllers/adoption.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Adoption:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64f1a2b3c4d5e6f7a8b9c0d1
 *         owner:
 *           type: string
 *           description: ID del usuario que adopta
 *           example: 64f1a2b3c4d5e6f7a8b9c0d2
 *         pet:
 *           type: string
 *           description: ID de la mascota adoptada
 *           example: 64f1a2b3c4d5e6f7a8b9c0d3
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * tags:
 *   name: Adoptions
 *   description: Endpoints para la gestión de adopciones
 */

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtiene el listado completo de adopciones
 *     tags: [Adoptions]
 *     responses:
 *       200:
 *         description: Listado de adopciones obtenido exitosamente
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
 *                     $ref: '#/components/schemas/Adoption'
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", getAllAdoptions);

/**
 * @swagger
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Obtiene una adopción por su ID
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de Mongo de la adopción
 *     responses:
 *       200:
 *         description: Adopción encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/Adoption'
 *       400:
 *         description: El id no es un ObjectId válido
 *       404:
 *         description: Adopción no encontrada
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:aid", getAdoption);

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Adopta una mascota a nombre de un usuario
 *     description: Marca la mascota como adoptada, la asocia al usuario dueño y crea el registro de adopción.
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de Mongo del usuario que adopta
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de Mongo de la mascota a adoptar
 *     responses:
 *       201:
 *         description: Mascota adoptada exitosamente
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
 *                   example: Mascota adoptada exitosamente
 *                 payload:
 *                   $ref: '#/components/schemas/Adoption'
 *       400:
 *         description: Ids con formato inválido, o la mascota ya fue adoptada
 *       404:
 *         description: Usuario o mascota no encontrados
 *       500:
 *         description: Error interno del servidor
 */
router.post("/:uid/:pid", createAdoption);

export default router;

import { Router } from "express";
import { getPets, getPetById, createPet } from "../controllers/pet.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pet:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64f1a2b3c4d5e6f7a8b9c0d1
 *         name:
 *           type: string
 *           example: Rocky
 *         specie:
 *           type: string
 *           example: dog
 *         birthDate:
 *           type: string
 *           format: date
 *           example: 2020-05-10
 *         adopted:
 *           type: boolean
 *           example: false
 *         owner:
 *           type: string
 *           nullable: true
 *           description: ID del usuario dueño (null si no fue adoptada)
 *           example: null
 *         image:
 *           type: string
 *   requestBodies:
 *     PetCreate:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - specie
 *             properties:
 *               name:
 *                 type: string
 *                 example: Rocky
 *               specie:
 *                 type: string
 *                 example: dog
 *               birthDate:
 *                 type: string
 *                 format: date
 *                 example: 2020-05-10
 */

/**
 * @swagger
 * tags:
 *   name: Pets
 *   description: Endpoints para la gestión de mascotas
 */

/**
 * @swagger
 * /api/pets:
 *   get:
 *     summary: Obtiene el listado completo de mascotas
 *     tags: [Pets]
 *     responses:
 *       200:
 *         description: Listado de mascotas obtenido exitosamente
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
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", getPets);

/**
 * @swagger
 * /api/pets/{pid}:
 *   get:
 *     summary: Obtiene una mascota por su ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de Mongo de la mascota
 *     responses:
 *       200:
 *         description: Mascota encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/Pet'
 *       404:
 *         description: Mascota no encontrada
 *       500:
 *         description: Error interno del servidor (incluye id con formato inválido)
 */
router.get("/:pid", getPetById);

/**
 * @swagger
 * /api/pets:
 *   post:
 *     summary: Crea una nueva mascota
 *     tags: [Pets]
 *     requestBody:
 *       $ref: '#/components/requestBodies/PetCreate'
 *     responses:
 *       201:
 *         description: Mascota creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/Pet'
 *       400:
 *         description: Faltan datos obligatorios (name y/o specie)
 *       500:
 *         description: Error interno del servidor
 */
router.post("/", createPet);

export default router;

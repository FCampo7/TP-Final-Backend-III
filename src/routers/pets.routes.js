import { Router } from "express";
import { getPets, getPetById, createPet } from "../controllers/pet.controller.js";

const router = Router();

router.get("/", getPets);
router.get("/:pid", getPetById);
router.post("/", createPet);

export default router;

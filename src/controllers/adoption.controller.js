import mongoose from "mongoose";
import AdoptionRepository from "../repositories/AdoptionRepository.js";
import UserRepository from "../repositories/UserRepository.js";
import PetRepository from "../repositories/PetRepository.js";

const adoptionRepo = new AdoptionRepository();
const userRepo = new UserRepository();
const petRepo = new PetRepository();

export const getAllAdoptions = async (req, res) => {
    try {
        const adoptions = await adoptionRepo.getAdoptions();
        res.status(200).json({ status: "success", payload: adoptions });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

export const getAdoption = async (req, res) => {
    try {
        const { aid } = req.params;
        if (!mongoose.isValidObjectId(aid)) {
            return res.status(400).json({ status: "error", error: "El id de adopción no es válido" });
        }
        const adoption = await adoptionRepo.getAdoptionById(aid);
        if (!adoption) return res.status(404).json({ status: "error", error: "Adopción no encontrada" });
        res.status(200).json({ status: "success", payload: adoption });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

export const createAdoption = async (req, res) => {
    try {
        const { uid, pid } = req.params;

        if (!mongoose.isValidObjectId(uid) || !mongoose.isValidObjectId(pid)) {
            return res.status(400).json({ status: "error", error: "El id de usuario o de mascota no es válido" });
        }

        const user = await userRepo.getUserById(uid);
        if (!user) return res.status(404).json({ status: "error", error: "Usuario no encontrado" });

        const pet = await petRepo.getPetById(pid);
        if (!pet) return res.status(404).json({ status: "error", error: "Mascota no encontrada" });

        if (pet.adopted) {
            return res.status(400).json({ status: "error", error: "La mascota ya fue adoptada" });
        }

        user.pets.push(pet._id);
        await userRepo.updateUser(user._id, { pets: user.pets });
        await petRepo.updatePet(pid, { adopted: true, owner: uid });

        const adoption = await adoptionRepo.createAdoption({ owner: uid, pet: pid });

        res.status(201).json({ status: "success", message: "Mascota adoptada exitosamente", payload: adoption });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

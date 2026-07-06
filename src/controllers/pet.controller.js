import PetRepository from "../repositories/PetRepository.js";

const petRepo = new PetRepository();

export const getPets = async (req, res) => {
    try {
        const pets = await petRepo.getPets();
        res.status(200).json({ status: "success", payload: pets });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

export const getPetById = async (req, res) => {
    try {
        const { pid } = req.params;
        const pet = await petRepo.getPetById(pid);
        if (!pet) return res.status(404).json({ status: "error", error: "Mascota no encontrada" });
        res.status(200).json({ status: "success", payload: pet });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

export const createPet = async (req, res) => {
    try {
        const { name, specie, birthDate } = req.body;
        if (!name || !specie) {
            return res.status(400).json({ status: "error", error: "Faltan datos: name y specie son obligatorios" });
        }
        const pet = await petRepo.createPet({ name, specie, birthDate });
        res.status(201).json({ status: "success", payload: pet });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

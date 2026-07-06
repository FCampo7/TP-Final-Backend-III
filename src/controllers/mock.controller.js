import { generateMockUsers, generateMockPets } from "../mocks/mocking.js";
import UserRepository from "../repositories/UserRepository.js";
import PetRepository from "../repositories/PetRepository.js";

const userRepo = new UserRepository();
const petRepo = new PetRepository();

export const mockingPets = (req, res) => {
    const pets = generateMockPets(100);
    res.status(200).json({ status: "success", payload: pets });
};

export const mockingUsers = (req, res) => {
    const users = generateMockUsers(50);
    res.status(200).json({ status: "success", payload: users });
};

export const generateData = async (req, res) => {
    try {
        const users = Number(req.body.users) || 0;
        const pets = Number(req.body.pets) || 0;

        if (users <= 0 && pets <= 0) {
            return res.status(400).json({ status: "error", error: "Debe indicar al menos un parámetro numérico 'users' o 'pets' mayor a 0" });
        }

        const mockUsers = users > 0 ? generateMockUsers(users).map(({ _id, ...rest }) => rest) : [];
        const mockPets = pets > 0 ? generateMockPets(pets).map(({ _id, ...rest }) => rest) : [];

        const insertedUsers = mockUsers.length ? await userRepo.createManyUsers(mockUsers) : [];
        const insertedPets = mockPets.length ? await petRepo.createManyPets(mockPets) : [];

        res.status(201).json({
            status: "success",
            message: `Se insertaron ${insertedUsers.length} usuarios y ${insertedPets.length} mascotas`,
            payload: {
                users: insertedUsers,
                pets: insertedPets
            }
        });
    } catch (error) {
        console.error("Error en generateData:", error);
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

import UserRepository from "../repositories/UserRepository.js";
import UserDTO from "../dto/UserDTO.js";

const userRepo = new UserRepository();

export const getUsers = async (req, res) => {
    try {
        const users = await userRepo.getUsers();
        res.status(200).json({ status: "success", payload: users.map((user) => new UserDTO(user)) });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { uid } = req.params;
        const user = await userRepo.getUserById(uid);
        if (!user) return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
        res.status(200).json({ status: "success", payload: new UserDTO(user) });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message || "Internal Server Error" });
    }
};

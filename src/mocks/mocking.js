import mongoose from "mongoose";
import { createHash } from "../utils.js";

const firstNames = ["Juan", "Maria", "Carlos", "Ana", "Pedro", "Lucia", "Diego", "Sofia", "Martin", "Valentina"];
const lastNames = ["Gomez", "Fernandez", "Rodriguez", "Perez", "Lopez", "Diaz", "Martinez", "Suarez", "Romero", "Sosa"];
const species = ["dog", "cat", "bird", "rabbit", "hamster"];
const petNames = ["Rocky", "Luna", "Max", "Bella", "Toby", "Nina", "Simon", "Coco", "Milo", "Nala"];

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomDate = (startYear, endYear) => new Date(
    randomInt(startYear, endYear),
    randomInt(0, 11),
    randomInt(1, 28)
);

export const generateMockUsers = (count) => {
    const hashedPassword = createHash("coder123");
    const users = [];

    for (let i = 0; i < count; i++) {
        const first_name = randomItem(firstNames);
        const last_name = randomItem(lastNames);

        users.push({
            _id: new mongoose.Types.ObjectId().toString(),
            first_name,
            last_name,
            email: `${first_name}.${last_name}${i}@coder.com`.toLowerCase(),
            age: randomInt(18, 65),
            password: hashedPassword,
            role: Math.random() < 0.5 ? "user" : "admin",
            pets: []
        });
    }

    return users;
};

export const generateMockPets = (count) => {
    const pets = [];

    for (let i = 0; i < count; i++) {
        pets.push({
            _id: new mongoose.Types.ObjectId().toString(),
            name: randomItem(petNames),
            specie: randomItem(species),
            birthDate: randomDate(2015, 2024),
            adopted: false,
            owner: null
        });
    }

    return pets;
};

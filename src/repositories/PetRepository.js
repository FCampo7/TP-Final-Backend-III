import PetDAO from "../dao/PetDAO.js";

export default class PetRepository {
    constructor() {
        this.dao = new PetDAO();
    }

    async getPets(query = {}) {
        return await this.dao.get(query);
    }

    async getPetById(id) {
        return await this.dao.getById(id);
    }

    async createPet(data) {
        return await this.dao.create(data);
    }

    async createManyPets(data) {
        return await this.dao.createMany(data);
    }

    async updatePet(id, data) {
        return await this.dao.update(id, data);
    }
}

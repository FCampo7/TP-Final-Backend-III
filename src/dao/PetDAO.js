import petModel from "../model/petModel.js";

export default class PetDAO {
    async get(query = {}) {
        return await petModel.find(query);
    }

    async getById(id) {
        return await petModel.findById(id);
    }

    async create(data) {
        return await petModel.create(data);
    }

    async createMany(data) {
        return await petModel.insertMany(data);
    }
}

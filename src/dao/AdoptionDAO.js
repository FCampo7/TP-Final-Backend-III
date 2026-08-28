import adoptionModel from "../model/adoptionModel.js";

export default class AdoptionDAO {
    async get(query = {}) {
        return await adoptionModel.find(query);
    }

    async getById(id) {
        return await adoptionModel.findById(id);
    }

    async create(data) {
        return await adoptionModel.create(data);
    }
}

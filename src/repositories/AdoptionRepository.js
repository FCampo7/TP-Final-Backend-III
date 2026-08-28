import AdoptionDAO from "../dao/AdoptionDAO.js";

export default class AdoptionRepository {
    constructor() {
        this.dao = new AdoptionDAO();
    }

    async getAdoptions(query = {}) {
        return await this.dao.get(query);
    }

    async getAdoptionById(id) {
        return await this.dao.getById(id);
    }

    async createAdoption(data) {
        return await this.dao.create(data);
    }
}

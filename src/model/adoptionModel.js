import { Schema, model, Types } from "mongoose";

const adoptionCollection = "adoptions";

const adoptionSchema = new Schema({
    owner: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    pet: {
        type: Types.ObjectId,
        ref: "pets",
        required: true
    }
}, {
    timestamps: true
});

const adoptionModel = model(adoptionCollection, adoptionSchema);

export default adoptionModel;

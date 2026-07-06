import { Schema, model, Types } from "mongoose";

const petCollection = "pets";

const petSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    specie: {
        type: String,
        required: true
    },
    birthDate: {
        type: Date
    },
    adopted: {
        type: Boolean,
        default: false
    },
    owner: {
        type: Types.ObjectId,
        ref: "users",
        default: null
    },
    image: {
        type: String
    }
});

const petModel = model(petCollection, petSchema);

export default petModel;

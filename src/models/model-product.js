import { Schema, model } from "mongoose";

const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: "No hay descripcion."
    },
    price: {
        type: Number,
        required: true
    }
});

export const Product = model("products", productSchema);
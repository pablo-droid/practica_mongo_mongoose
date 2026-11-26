import mongoose from "mongoose";

export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.URI);
    } catch (error) {
        throw `Data base connection failed: ${error}`;
    }
};
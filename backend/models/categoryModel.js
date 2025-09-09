import mongoose from "mongoose";

export const categorySchema = new mongoose.Schema({
    username: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, requried:  true}
});
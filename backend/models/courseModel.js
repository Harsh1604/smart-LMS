import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    category: {type: String, requried:  true, }
});
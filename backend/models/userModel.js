import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
    username: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, requried:  true},
    role: {type: String, enum: ['student', 'instructor', 'admin'], default: 'student'}
});
import mongoose from "mongoose";

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;


const registerSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    // username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: {
        type: String,
        required: true,
    },
    password: { type: String, required: true },
});

const RegisterModel = mongoose.model('Register', registerSchema);

export default RegisterModel;
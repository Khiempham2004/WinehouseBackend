import mongoose from "mongoose";

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const loginSchema = mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },

});

const LoginModel = mongoose.model('Login', loginSchema);

export default LoginModel;
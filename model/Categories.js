import mongoose from 'mongoose';
const Schema = mongoose.Schema; 

const cartSchema = new mongoose.Schema({
    productId : Number,
    name : String,
    price :  Number,
    image : String,
    quantify : {
        type : Number,
        default : 1
    }
})

const CartModel = mongoose.model("Cart" , cartSchema);

export default CartModel;

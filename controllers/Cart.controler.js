import CartModel from '../Model/Categories.js'

export const addToCart = async (req,res) => {
    try {
        const cart = await Cart.find();
        res.json(cart);
    } catch (error) {
        console.log(error);
        res.status(500).send("Cart return error! " , error);
        
    }
}
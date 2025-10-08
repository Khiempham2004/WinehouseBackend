import CartModel from '../Model/Categories.js'

export const addToCart = async (req,res) => {
    try {
        const cart = await CartModel.find();
        res.json(cart);
    } catch (error) {
        console.log(error);
        res.status(500).send("Cart return error! " , error);
    }
};

export const updateCart = async (req ,res) => {
    try {
        const {productId , name , price , image} = req.body;

        const exists = await CartModel.findOne({productId});
        if (exists) {
            exists.quantify += 1;
            await exists.save();
            return res.json({message : "Cap nhat so luong" , cart:exists });
        };

        const newItem = new CartModel({productId , name, price , image});
        await newItem.save();
        res.status(200).json({message : "Da them san pham vao gio hang: " , cart : newItem});
    } catch (error) {
        console.log(error);
        res.status(501).send(error);
    }
}

export const updateCartGories = async(req , res) => {
    try {
        const { quantity } = req.body;
        const item = await CartModel.findByIdAndUpdate(req.params.id, { quantity }, { new: true });
        res.json(item);
    } catch (error) {
        console.log("update cart error!" , error);
        res.json(error)
    }
}

export const removeCart = async (req , res) => {
    try {
        const remove = await CartModel.findByIdAndDelete(req.params.id);
        res.json({message : "Da xoa san pham"});
    } catch (error) {
        console.log(error);
        res.status(400).json("error delete cart!" , error);
    }
}
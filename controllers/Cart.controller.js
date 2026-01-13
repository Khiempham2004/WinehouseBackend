import CartModel from '../Model/Categories.js'
import jwt from 'jsonwebtoken';

// lay gio hang
export const addToCart = async (req, res) => {
    try {
        const cart = await CartModel.find();
        res.json(cart);
    } catch (error) {
        console.log(error);
        res.status(500).send("Cart return error! ", error);
    }
};

// thêm san pham vao gio hang
export const updateCart = async (req, res) => {
    try {
        const { productId, name, price, image } = req.body;

        // ep kieu price sang so
        const numericPrice = Number(price);

        const exists = await CartModel.findOne({ productId });
        if (exists) {
            // co thi tang so luong
            exists.quantify += 1;
            await exists.save();
            return res.json({ message: "Cap nhat so luong", cart: exists });
        } else {
            // chua co thi them moi
            const newCartItem = new CartModel({
                productId, name, price, image, quantify: 1
            });
            await newCartItem.save();
            return res.status(200).json({ message: "Da them san pham moi vao gio hang", cart: newCartItem });
        }
    } catch (error) {
        console.log(error);
        res.status(501).send({ message: "Error adding to cart", error: error.message });
    }
};

// Tăng số lượng
export const increaseCart = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await CartModel.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ hàng!" });
        };

        const updated = await CartModel.findByIdAndUpdate(
            id,
            { $inc: { quantity: 1 } },
            { new: true }
        );

        // item.quantity += 1;
        await item.save();
        res.status(200).json({ message: "Tăng số lượng thành công!", item: updated });
    } catch (error) {
        console.log("Increase quantity error:", error);
        res.status(500).json({ message: "Lỗi khi tăng số lượng", error: error.message });
    }
};


// Giảm số lượng sản phẩm 
export const decreaseCart = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await CartModel.findById(id);

        if (!item) return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ hàng!" });

        if (item.quantity > 1) {
            const updated = await CartModel.findByIdAndUpdate(
                id,
                { $inc: { quantity: -1 } },
                { new: true }
            );

            // item.quantity -= 1;
            // await item.save();
            res.status(200).json({ message: "Giảm số lượng thành công!", item: updated });
        }

        await CartModel.findByIdAndDelete(id);
        res.status(200).json({ message: "Sản phẩm đã được xóa khỏi giỏ hàng!", deleted: true, id })
    } catch (error) {
        console.error("Decrease quantity error:", error);
        res.status(400).json({ message: "Lỗi khi giảm số lượng", error: error.message });
    }
};



// cap nhat so luong san pham
export const updateCartGories = async (req, res) => {
    try {
        const { quantity } = req.body;
        const item = await CartModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item) {
            return res.status(404).json({ message: "Khong tim thay san pham de cap nhat" });
        };
        res.json(item);
    } catch (error) {
        console.log("update cart error!", error);
        res.status(401).json({ message: "Error update cart item", error: error.message });
    }
};




// xoa san pham
export const removeCart = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Id san pham can xoa : ", id);

        if (!id) {
            return res.status(400).json({ message: "Thieu id san pham" });
        }

        // Kiem tra id hop le 
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json("ID san pham khong hop le");
        };


        const remove = await CartModel.findByIdAndDelete(id);

        if (!remove) {
            return res.status(404).json("khong tim thay san pham de xoa");
        };
        res.json({ message: "Da xoa san pham", remove });
    } catch (error) {
        console.log("Loi khi xoa gio hang! ", error);
        res.status(500).json({ message: "Error delete cart item ", error: error.message });
    }
};
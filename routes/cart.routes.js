import express from 'express';
import {
    addToCart,
    updateCart,
    updateCartGories,
    removeCart,
    increaseCart,
    decreaseCart
} from '../controllers/Cart.controller.js';
import { verifyToken } from '../Middleware/authMiddleware.js';

const routerCart = express.Router();

routerCart.get('/cart', addToCart);
routerCart.post('/updateCart', updateCart);
routerCart.put('/updateCartGories/:id', updateCartGories);

// Tang giam so luong
routerCart.put('/increaseCart/:id',  increaseCart);
routerCart.put('/decreaseCart/:id', decreaseCart);

routerCart.delete('/removeCart/:id', removeCart);

export default routerCart;
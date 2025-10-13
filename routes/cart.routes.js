import express from 'express';
import { addToCart, updateCart, updateCartGories, removeCart , decreaseCart} from '../controllers/Cart.controller.js';

const routerCart = express.Router();

routerCart.get('/cart', addToCart);
routerCart.post('/updateCart', updateCart);
routerCart.put('/updateCartGories/:id', updateCartGories);
routerCart.put('/decreaseCart/:id ' , decreaseCart)
routerCart.delete('/removeCart/:id', removeCart)

export default routerCart;
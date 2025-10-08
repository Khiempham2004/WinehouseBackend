import express from 'express';
import { addToCart , updateCart,updateCartGories , removeCart } from '../controllers/Cart.controller.js';
const routerCart = express.Router();

routerCart.get('/cart' , addToCart);
routerCart.post('/updateCart' , updateCart);
routerCart.put('/updateCartGories' , updateCartGories);
routerCart.delete('/removeCart' , removeCart)
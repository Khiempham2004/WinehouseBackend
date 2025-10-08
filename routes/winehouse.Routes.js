import express from 'express';
import { RegisterController } from '../controllers/RegisterController.js';
import { LoginController } from '../controllers/Login.Controller.js';
const routerWine = express.Router();

routerWine.post('/register', RegisterController );
routerWine.post('/login',LoginController);



routerWine.delete('/register/:id', async (req, res) => {
    try {
        const deleteWine = await registerWine.findByIdAndDelete(req.params.id);
        if (!deleteWine) {
            res.status(404).json({ message: 'không tìm thấy register' })
        }
        res.json({ message: "xóa thành công", deleteWine });
    } catch (error) {
        res.json({ message: error.message })
    }
});

export default routerWine;
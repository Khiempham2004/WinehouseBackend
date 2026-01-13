import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import routerWine from './routes/winehouse.Routes.js';
import routerCart from './routes/cart.routes.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 9000;

app.use(express.json());
app.use(cors());
// app.use(bodyParser.json());
// middelware trong index.js
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/winehouse', routerWine);
app.use('/winehouse', routerCart);


app.get('/categories', (req, res) => {
    res.json("API is running...");
}
);

// app.listen(port, () => {
//     console.log(`Api đag chạy tại http://localhost:${port}`);
// });


mongoose
    .connect(process.env.MONGO_URI,
        { useNewUrlParser: true, useUnifiedTopology: true })
    .then(app.listen(PORT, () => console.log(`Winehouse is running ${PORT}`)))
    .catch(err => console.log(err));

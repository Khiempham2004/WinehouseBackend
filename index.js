import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import routerWine from './routes/winehouse.Routes.js';
import bodyParser from 'body-parser';


// dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cors());
app.use(bodyParser.json());


app.use('/winehouse', routerWine);

app.get('/categories', (req, res) => {
    res.json("API is running...");
    }
);

// app.listen(port, () => {
//     console.log(`Api đag chạy tại http://localhost:${port}`);
// });


mongoose
    .connect('mongodb://localhost:27017/winehouseDB',
        { useNewUrlParser: true, useUnifiedTopology: true })
    .then(app.listen(PORT, () => console.log(`Winehouse is running ${PORT}`)))
    .catch(err => console.log(err));
        
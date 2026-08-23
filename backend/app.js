import express from 'express';
import product from './routes/productRoutes.js';
import errorHandleMiddleware from './middlewares/error.js';
import user from './routes/userRoutes.js';
import order from './routes/orderRoutes.js';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import dotenv from 'dotenv';
import payment from './routes/paymentRoute.js';
import chat from './routes/chatRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

//app.use to use cookie parser middleware


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()
//MIDDLEWARE
app.use(express.json({limit: '50mb'}));//to accept json data
 app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); 
 app.use(fileUpload());
//to activate routes
app.use('/api/v1', product);
app.use('/api/v1', user);
app.use('/api/v1',order);
app.use('/api/v1',payment);
app.use('/api/v1',chat);

// server static files
app.use(express.static(path.join(__dirname, '../frontend/dist')));
app.get("*", (_, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend/dist/index.html'));
});
app.use(errorHandleMiddleware);
if(process.env.NODE_ENV === 'PRODUCTION') {
dotenv.config({path:'backend/config/config.env'});
}
//module.exports = app;
export default app; //ES6

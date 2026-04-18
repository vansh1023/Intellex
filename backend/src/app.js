import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';



// Creating server instance
export const app = express();



// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



// Basic health route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running!' });
});





import {authRouter} from './routes/auth.routes.js';





app.use('/api/auth', authRouter)
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';



// Creating server instance
export const app = express();



// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



// Basic health route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running!' });
});





import {authRouter} from './routes/auth.routes.js';
import { chatRouter } from './routes/chat.routes.js';





app.use('/api/auth', authRouter)
app.use('/api/chats', chatRouter)
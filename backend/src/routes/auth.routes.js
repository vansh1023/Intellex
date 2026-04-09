import { Router } from 'express'
import { registerUserController } from '../controllers/auth.controller.js'
import { registerValidator } from '../validators/auth.validator.js';

export const authRouter = Router()


authRouter.post('/register', registerValidator, registerUserController);

import { Router } from 'express'
import { getMeController, loginUserController, registerUserController, resendVerification, verifyEmail } from '../controllers/auth.controller.js'
import { loginValidator, registerValidator } from '../validators/auth.validator.js';
import { authUser } from '../middlewares/auth.middleware.js';

export const authRouter = Router()


authRouter.post('/register', registerValidator, registerUserController);



authRouter.post('/login', loginValidator, loginUserController)


authRouter.get('/verify-email', verifyEmail)


authRouter.get('/get-me', authUser, getMeController)


authRouter.post('/resend-verification', resendVerification)

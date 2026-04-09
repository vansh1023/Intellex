import userModel from '../models/user.model.js';
import { sendEmail } from '../services/mail.service.js';

export async function registerUserController(req, res) {
    try {

        const { username, email, password } = req.body;

        const isUserAlreadyExists = await userModel.findOne({
             $or: [ { email }, { username } ] 
        });

        if (isUserAlreadyExists) {
            return res.status(409).json({
                message: "User with this email or username already exists",
                success: false,
                err: "User already exists"
            });
        }

        const user = await userModel.create({
            username,
            email,
            password
        });

        await sendEmail({
            to: email,
            subject: 'Welcome to Intellex',
            html: ` <h1>Welcome, ${username}!</h1>
                    <p>Thank you for registering at our app. We're excited to have you on board!</p>`,

        })

        res.status(201).json({
            message: "User registered successfully",
            success: true,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

    } catch (err) {
        console.log(err)
    }
}

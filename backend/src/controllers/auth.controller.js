import userModel from '../models/user.model.js';
import { sendEmail } from '../services/mail.service.js';
import jwt from 'jsonwebtoken'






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

        const emailVerificationToken = jwt.sign({
            email: user.email
        }, process.env.JWT_SECRET, { 
            expiresIn: "30m"
         })

        await sendEmail({
            to: user.email,
            subject: 'Welcome to Intellex',
            html: ` <h1>Welcome, ${username}!</h1>
                    <p>Thank you for registering at our app. We're excited to have you on board!</p>
                    <p>Please verify your email by clicking the button below:</p>
                    <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}" > Verify Email </a>
                    <p>If you didn't create an account, you can ignore this email.</p>
                    <p> Best Regards, <br /> The Intellex Team </p>
                `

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




export async function loginUserController(req, res){

    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select('+password')

    if(!user){
        return res.status(401).json({
            message: "Invalid email or password",
            success: false,
            err: "User not found"
        })
    }

    const isMatch = await user.comparePassword(password, user.password)

    if(!isMatch){
        return res.status(401).json({
            message: "Invalid email or password",
            success: false,
            err: "Password incorrect"
        })
    }

    if(!user.verified){
        return res.status(400).json({
            message: "Please verify your email before log in",
            success: false,
            err: "Email not verified"
        })
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username
    }, process.env.JWT_SECRET,{
        expiresIn: "7d"
    })


    res.cookie("token", token)

    res.status(201).json({
        message: "User logged in successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })


}




export async function verifyEmail(req, res){

    try {
        
        const { token } = req.query

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findOne({email: decoded.email})

        if(!user){
            return res.status(401).json({
                message: "Invalid token",
                success: false,
                err: "User not found"
            })
        }


        if (user.verified) {
            const html = 
            ` <h1> Email is Already verified </h1>
              <p> You can now log in to your account. </p>
              <a href="http://localhost:5173/login" > Go to Login </a>
            `

            return res.send(html)
        }


        user.verified = true

        await user.save()

        const html = 
        ` <h1> Email Verified Successfully </h1>
          <p> Your email has beed verified. You can now log in to your account. </p>
          <a href="http://localhost:5173/login" > Go to Login </a>
        `

        res.send(html)

    } catch (err) {
        console.log(err)
        return res.status(400).json({
            message: "Invalid or expired token",
            success: false,
            err: err.message
        })
    }
}





export async function getMeController(req, res){

    const userId = req.user.id

    const user = await userModel.findById(userId)

     if(!user){
        return res.status(401).json({
            message: "Invalid token",
            success: false,
            err: "User not found"  
        })
    }

    res.status(200).json({
        message: "User fetched successfully",
        success: true,
        user
    })

}





export const resendVerification = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.verified) {
            return res.status(400).json({ message: "Already verified" });
        }


        const emailVerificationToken = jwt.sign({
            email: email
        }, process.env.JWT_SECRET, { 
            expiresIn: "10m"
         })

        await sendEmail({
            to: email,
            subject: 'Welcome to Intellex',
            html: ` <h1>Welcome, ${username}!</h1>
                    <p>Thank you for registering at our app. We're excited to have you on board!</p>
                    <p>Please verify your email by clicking the button below:</p>
                    <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}" > Verify Email </a>
                    <p>If you didn't create an account, you can ignore this email.</p>
                    <p> Best Regards, <br /> The Intellex Team </p>
                `

        })
        

        res.json({ message: "Verification email sent again" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
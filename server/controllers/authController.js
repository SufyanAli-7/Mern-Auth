import userModel from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import transporter from '../config/nodemailer.js';
import {EMAIL_VERIFY_TEMPLATE , PASSWORD_RESET_TEMPLATE} from '../config/emailTemplates.js';


export const register = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({success: false, message: 'Missing Details'});            
        }

        const exitingUser = await userModel.findOne({email});

        if (exitingUser) {
            return res.status(400).json({success: false, message: 'User Already Exists'});            
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await new userModel({name, email, password: hashedPassword})
        await user.save();

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        // sending welcome email to the user
        const emailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Welcome to Our App',
            text: `Hello ${name},\n\nThank you for registering on our app. We are excited to have you on board!\n\nBest Regards,\nThe Team`
        };

        await transporter.sendMail(emailOptions);

        res.status(201).json({success: true, message: 'User Registered Successfully'});


    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}
    

export const login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({success: false, message: 'Email and Password are required'});            
        }

        const user = await userModel.findOne({email});
        
        if (!user) {
            return res.status(400).json({success: false, message: 'Invalid Credentials'});            
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({success: false, message: 'Invalid Credentials'});            
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(200).json({success: true, message: 'Login Successful'});

    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

export const logout = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });

        res.status(200).json({success: true, message: 'Logout Successful'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


// send verification OTP to the user email
export const sendVerifyOtp = async (req, res) => {
   try {
        const  userId  = req.userId;

        const user = await userModel.findById(userId);

        if (user.isAccountVerified) {
            return res.status(400).json({success: false, message: 'Account Already Verified'});            
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        await user.save();

        // Send OTP to user's email
        const emailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Email Verification OTP',
            html: EMAIL_VERIFY_TEMPLATE.replace('{{email}}', user.email).replace('{{otp}}', otp)
        };

        await transporter.sendMail(emailOptions);

        res.status(200).json({success: true, message: 'OTP sent successfully'});

   }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }

}

// verify user email using OTP
export const verifyEmail = async (req, res) => {
    try {
        const { otp } = req.body;
        const userId = req.userId;

        if (!userId || !otp) {
            return res.status(400).json({success: false, message: 'Missing Details'});            
        }
         
        const user = await userModel.findById(userId);

        if (user.verifyOtp !== otp || user.verifyOtp === '') {
            return res.status(400).json({success: false, message: 'Invalid OTP'});
        }

        if (user.verifyOtpExpireAt < Date.now()) {
            return res.status(400).json({success: false, message: 'OTP Expired'});
        } 

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = null;
        await user.save();

        res.status(200).json({success: true, message: 'Email Verified Successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

// check if the user is authenticated
export const isAuthenticated = async (req, res, next) => {
    try {
        res.status(200).json({success: true, message: 'User is authenticated'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

// send reset password OTP to the user email
export const sendResetOtp = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({success: false, message: 'Email is required'});            
        }

        const user = await userModel.findOne({email});

        if (!user) {
            return res.status(400).json({success: false, message: 'User Not Found'});            
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 10 * 60 * 1000;
        await user.save();

        // Send OTP to user's email
        const emailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Password Reset OTP',
            html: PASSWORD_RESET_TEMPLATE.replace('{{email}}', user.email).replace('{{otp}}', otp)
        };

        await transporter.sendMail(emailOptions);

        res.status(200).json({success: true, message: 'OTP sent successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

// reset user password using OTP
export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({success: false, message: 'Email, OTP and New Password are required'});            
        }

        const user = await userModel.findOne({email});

        if (!user) {
            return res.status(400).json({success: false, message: 'User Not Found'});            
        }

        if (user.resetOtp !== otp || user.resetOtp === '') {
            return res.status(400).json({success: false, message: 'Invalid OTP'});
        }

        if (user.resetOtpExpireAt < Date.now()) {
            return res.status(400).json({success: false, message: 'OTP Expired'});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = null;
        await user.save();

        res.status(200).json({success: true, message: 'Password reset successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


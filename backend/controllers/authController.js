import { userModel } from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import transporter from '../config/nodeMailer.js'

export const registration = async (req, res) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        return res.json({ success: false, message: 'information mising' })
    }

    try {
        let user = await userModel.findOne({ email })
        if (user) {
            return res.json({ success: false, message: 'user already exists' })
        }
        const hashedPass = await bcrypt.hash(password, 10,)
        user = await userModel.create({ name, email, password: hashedPass })

        let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2d' })
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 2 * 24 * 60 * 60 * 1000,
        })

        return res.json({ success: true, message: 'user created' })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ success: false, message: 'information missing' })
    }
    try {
        let user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: 'something went wrong' })
        }
        let isPassMatch = await bcrypt.compare(password, user.password)
        if (!isPassMatch) {
            return res.json({ success: false, message: 'something went wrong' })
        }
        let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2d' })
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 2 * 24 * 60 * 60 * 1000
        })
        return res.json({ success: true, message: 'login success' })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const logout = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true
        })
        return res.json({ success: true, message: 'logout success' })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const sendOTP = async (req, res) => {
    const otp = Math.floor(100000 + Math.random() * 900000)

    try {
        const userId = req.userId

        const user = await userModel.findById(userId)

        if (!user) {
            return res.json({ success: false, message: 'user not found' })
        }

        const mailDetails = {
            from: process.env.SENDER_MAIL,
            to: user.email,
            subject: 'Email veryfication OTP',
            text: `Hello, Your Email veryfication OTP is ${otp}.Kindely don't share it with anyone`
        }

        await transporter.sendMail(mailDetails)

        user.verifyOtp = otp
        user.verifyOtpExp = Date.now() + 2 * 60 * 1000
        await user.save()

        return res.json({ success: true, message: 'OTP Sent' })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const verifyOTP = async (req, res) => {
    try {
        const userId = req.userId
        const { otp } = req.body

        const user = await userModel.findOne({
            _id: userId,
            verifyOtp: otp,
            verifyOtpExp: { $gt: Date.now() }
        })
        
        if (!user) {
            return res.json({ success: false, message: 'incorrect OTP or OTP expired' })
        }
        user.isVerified = true
        user.verifyOtp = null
        user.verifyOtpExp = null
        await user.save()

        const mailDetails = {
            from: process.env.SENDER_MAIL,
            to: user.email,
            subject: `welcome Dear ${user.name}`,
            text: 'Hello, Welcome to our platform '
        }
        await transporter.sendMail(mailDetails)

        return res.json({ success: true, message: 'welcome Email sent' })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}
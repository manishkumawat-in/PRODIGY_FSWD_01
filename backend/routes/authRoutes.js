import express from 'express'
import { login, logout, registration, sendOTP, verifyOTP } from '../controllers/authController.js'
import userAuth from '../middleware/userAuth.js'


const authRouters = express.Router()

authRouters.post('/register', registration)
authRouters.post('/login', login)
authRouters.get('/logout', logout)
authRouters.get('/sendotp', userAuth, sendOTP)
authRouters.post('/verifyotp', userAuth, verifyOTP)

export default authRouters  
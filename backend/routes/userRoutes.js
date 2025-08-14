import express from 'express'
import userAuth from '../middleware/userAuth.js'
import { userData, isAuthenticated } from '../controllers/userController.js'

const userRouters = express.Router()

userRouters.get('/user-data', userAuth, userData)
userRouters.get('/isauth', userAuth, isAuthenticated)

export default userRouters 
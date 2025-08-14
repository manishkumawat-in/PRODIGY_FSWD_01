import mongoose from "mongoose"

const userSchema = mongoose.Schema({
    name : {
        type: String, 
        require: true, 
    },
    email: {
        type: String,
        unique: true,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verifyOtp: {
        type: String,
        default: null
    },
    verifyOtpExp: {
        type: Number,
        default: null
    }
})

export const userModel = mongoose.models.user || mongoose.model('user', userSchema)
import { userModel } from "../models/userModel.js"

export const userData = async (req, res) => {
    const userId = req.userId

    try {
        const user = await userModel.findById(userId)

        if (!user) {
            return res.json({ success: false, message: 'User Not Available' })
        }
        res.json({
            success: true,
            userData: {
                id: user._id,
                name: user.name
            }
        })
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

export const isAuthenticated = (req, res) => {
    try {
        res.json({ success: true })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


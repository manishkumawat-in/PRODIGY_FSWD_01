import jwt from 'jsonwebtoken'

const userAuth = (req, res, next) => {
    const token  = req.cookies.token
    
    if (!token) {
        return res.json({ success: false, message: 'Pleease Login' })
    } 
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)

        if (decodedToken.id) {
            req.userId = decodedToken.id
        } else {
            return res.json({ success: false, message: 'Please Login' })
        }
        next()
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export default userAuth
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongoDB.js'
import 'dotenv/config'
import cookieParser from 'cookie-parser'
import authRouters from './routes/authRoutes.js'
import userRouters from './routes/userRoutes.js'

const app = express()
const port = process.env.PORT || 3000
connectDB()

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(cookieParser())


app.get('/', (req, res) => {
    res.send("API Working...")
})
app.use('/api/auth', authRouters)
app.use('/api/user', userRouters)


app.listen(port, () => {
    console.log(`server is listening on the port of ${port}`)
})
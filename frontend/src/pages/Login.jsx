import { useNavigate } from "react-router-dom"
import { useState, useContext } from "react"
import { AppContext } from "../context/AppContext"
import axios from "axios"
import { toast } from "react-toastify"

const Login = () => {

    const { backendurl, isLoggedIn, getUserData } = useContext(AppContext)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const loginHandler = async (e) => {
        e.preventDefault()
        try { 
            const res = await axios.post(backendurl + '/api/auth/login',
                { email, password },
                { withCredentials: true }
            )
            if (res.data.success) {
                getUserData()
                navigate('/')
            } else {
                toast.error(res.data.message)
            }
        } catch (error) {
            toast.error(error.message)

        }
    }
    return (
        <div className="flex justify-center ">
            <div className="grid place-items-center bg-[#f1dede] w-[350px] py-8 mt-20">
                <h1 className="font-bold text-2xl">Login Account</h1>
                <h2 className="font-light mt-1 ">Login Your Account</h2>
                <form onSubmit={loginHandler} className="grid place-items-center gap-4 my-6">
                    <input type="email" name="email" placeholder="✉️ Enter Email"
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <input type="text" name="password" placeholder="🔑 Enter Password"
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <button type="submit" className="border rounded-2xl px-4 py-2 w-[200px] flex justify-center bg-[#f6efef] cursor-pointer mt-2">Login</button>
                </form>
                <p>Allready have <a href="/signup" className="underline">Signup Here</a></p>
            </div>
        </div>
    )
}

export default Login
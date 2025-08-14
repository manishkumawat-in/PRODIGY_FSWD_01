import { useContext, useState } from "react"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AppContext } from "../context/AppContext"
import { toast } from "react-toastify"
import useOTPSender from "../hooks/OTPSender.js"

const SignUp = () => {

    const { backendurl, getUserData } = useContext(AppContext)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const OTPSender = useOTPSender()

    const signUpHandler = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post(backendurl + '/api/auth/register',
                { name, email, password },
                { withCredentials: true }
            )
            if (data.success) {
                getUserData()
                navigate('/verifyOTP')
                OTPSender()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    return (
        <div className="flex justify-center ">
            <div className="grid place-items-center bg-[#f1dede] w-[350px] py-8 mt-20">
                <h1 className="font-bold text-2xl">Create Account</h1>
                <h2 className="font-light mt-1 ">Create Your Account</h2>
                <form onSubmit={signUpHandler} className="grid place-items-center gap-4 my-6">
                    <input type="text" name="name" placeholder="🙍 Enter Name"
                        onChange={(e) => setName(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <input type="email" name="email" placeholder="✉️ Enter Email"
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <input type="text" name="password" placeholder="🔑 Enter Password"
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <button type="submit"
                        className="border rounded-2xl px-4 py-2 w-[200px] flex justify-center bg-[#f6efef] cursor-pointer mt-2"
                    >SignUp</button>
                </form>
                <p>Allready have <a href="/login" className="underline">Login Here</a></p>
            </div>
        </div>
    )
}

export default SignUp
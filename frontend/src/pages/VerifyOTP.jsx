import { useNavigate } from "react-router-dom"
import { useState, useContext } from "react"
import { AppContext } from "../context/AppContext"
import axios from "axios"
import { toast } from "react-toastify"
import useOTPSender from "../hooks/OTPSender"

const VerifyOTP = () => {

    const { backendurl, getUserData } = useContext(AppContext)
    const [OTP, setOTP] = useState('')

    const navigate = useNavigate()
    const OTPSender = useOTPSender()

    const verifyHandler = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post(backendurl + '/api/auth/verifyotp',
                { otp: OTP },
                { withCredentials: true }
            )
            if (data.success) {
                getUserData()
                toast.success(data.message)
                navigate('/')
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
                <h1 className="font-bold text-2xl">verify Account</h1>
                <h2 className="font-light mt-1 ">Verify Your Account</h2>
                <form onSubmit={verifyHandler} className="grid place-items-center gap-4 my-6">
                    <input type="text" name="otp" placeholder="🔑 Enter OTP"
                        onChange={(e) => setOTP(e.target.value)}
                        className="bg-red-50 py-2 px-4 w-[300px] rounded-2xl" required />
                    <button
                        type="submit"
                        className="border rounded-2xl px-4 py-2 w-[200px] flex justify-center bg-[#f6efef] cursor-pointer mt-2"
                    >Verify OTP</button>
                </form>
                <p>haven't recieve
                    <button onClick={OTPSender} className="underline">Resend</button>
                </p>
            </div>
        </div>
    )
}

export default VerifyOTP
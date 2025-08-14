import { useContext } from "react"
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const useOTPSender = () => {
    const { backendurl } = useContext(AppContext)

    const OTPSender = async () => {
        try {
            const { data } = await axios.get(backendurl + '/api/auth/sendotp',
                { withCredentials: true }
            )

            if (data.success) {
                toast.success('OTP Sent')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }

    }
    return OTPSender
}

export default useOTPSender

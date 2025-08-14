import { useLocation } from 'react-router-dom'
import logo from '../assets/logo1.svg'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Header = () => {

    const location = useLocation()
    const { backendurl, userName, setUserName, setIsLoggedIn } = useContext(AppContext)

    const logOutHandler = async () => {
        try {
            const { data } = await axios.get(backendurl + '/api/auth/logout', { withCredentials: true })
            if (data.success) {
                setIsLoggedIn(false)
                setUserName(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <>
            <header className='flex items-center justify-between h-20 w-full '>
                <div className='w-28 ms-7'>
                    <a href="/"><img src={logo} alt="logo" className='w-full h-full' /></a>
                </div>
                <div className='me-7'>
                    {
                        userName ?

                            <div className='flex justify-center items-center relative group bg-zinc-800 text-white w-8 h-8 rounded-full cursor-pointer'>
                                {userName[0].toUpperCase()}
                                <div className='absolute top-8 right-0 w-28 text-black group-hover:block hidden'>
                                    <ul className='bg-zinc-200 list-none'>
                                        <li className='hover:bg-zinc-300 p-2' onClick={logOutHandler}>Logout</li>
                                    </ul>
                                </div>
                            </div>

                            : location.pathname === '/'
                            && <a href="/login" className='border rounded-2xl py-1.5 px-4'>Login →</a>
                    }
                </div>
            </header>
        </>
    )
}

export default Header
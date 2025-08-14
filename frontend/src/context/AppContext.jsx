import { useEffect } from "react";
import { createContext, useState } from "react";
import axios from 'axios'

export const AppContext = createContext()

const backendurl = import.meta.env.VITE_BACKEND_URL

export const AppContextProvider = (props) => {
    const [userName, setUserName] = useState(false)
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    const getUserData = async () => {
        try {
            const { data } = await axios.get(backendurl + '/api/user/user-data',
                { withCredentials: true }
            )
            if (data.success) {
                setIsLoggedIn(true)
                setUserName(data.userData.name)
            }
        } catch (error) {
            console.log(error.message);
        }
    }

    useEffect(() => {
        getUserData()
    }, [])

    const value = {
        backendurl,
        isLoggedIn, setIsLoggedIn,
        userName, setUserName,
        getUserData
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
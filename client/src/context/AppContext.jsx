import axios from "axios";
import { createContext, useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext()


export const AppContextProvider = ({children})=>{
    
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userData, setUserData] = useState(null)

    const getUserStatus = () =>{
        axios.defaults.withCredentials = true;
        axios.get(`${backendUrl}/api/auth/is-auth`)
        .then((res) => {
          const { success } = res.data;
          if (success) {
            setIsLoggedIn(true);
            getUserData();
          }
        })
        .catch((err) => {
           console.error("Error checking auth status:", err);
        })
     }
     const getUserData = () =>{
        axios.defaults.withCredentials = true;
        axios.get(`${backendUrl}/api/user/data`)
        .then((res) => {
            const { success, userData } = res.data;
            if (success) {
                setUserData(userData);
            }
        })
        .catch((err) => {
            toast.error(err.response?.data?.message || "Failed to fetch user data");
        })
     }

     useEffect(()=>{
        getUserStatus();
     },[])

    const value = {
        backendUrl,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        getUserData
    }

    return(
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
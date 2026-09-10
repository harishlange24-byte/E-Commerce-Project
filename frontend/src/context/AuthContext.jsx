import { createContext,useEffect,useState } from "react";
import {loginUser,logoutUser,registerUser,getProfile} from "../services/auth.service.js"
import * as AdminService from "../services/auth.service.js"
export const AuthContext = createContext();

function AuthProvider({children}){
    const [user,setUser] = useState(null);
    const [admin,setAdmin] = useState(null)
    const [loading, setLoading] = useState(true);
     const fetchProfile = async ()=>{
        try{
            console.log("Fetching profile...");
            const res = await getProfile();
             console.log("PROFILE SUCCESS", res.data);
            setUser(res.data.user)
        }catch(err) {
            console.log("PROFILE FAILED", err?.response?.status ?? err.message ?? err);
            setUser(null)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        fetchProfile();
    },[])

    

    const login  = async (data) =>{
        const res = await loginUser(data)
       await fetchProfile()
        return res;
    }
    const register = async (data) =>{
        return await registerUser(data)
    }

    const logout = async () =>{
        await logoutUser();
        setUser(null)
    }


   
    return (
        <AuthContext.Provider
        value={{
            user,
            loading,
            login,
            register,
            logout,
           
        }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
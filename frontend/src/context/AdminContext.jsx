import { createContext, useState,useEffect } from "react";
import * as AdminService from "../services/admin.service"
 export const AdminContext = createContext()
function AdminProvider({children}){
    const [loading,setLoading] = useState(false)
    const [admin,setAdmin] = useState(null)
    const [products,setProducts] = useState([])

    const getAdminProfile = async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.getAdminprofile()
            setAdmin(res.data.user)
        }catch(err){
            console.log(err.response?.data)
            setAdmin(null)
        }finally{
            setLoading(false)
        }
    }

    useEffect(() => {
   getAdminProfile();
}, []);

    const updateProfile = async (data) => {

    try {

        setLoading(true);

        const res = await AdminService.updateAdminProfile(data);
        await getAdminProfile();

        setAdmin(res.data.user);

        return res;

    } catch(err) {

        console.log(err.response?.data);

    } finally {

        setLoading(false);

    }

}
const changePassword = async (data) => {
    try {

        setLoading(true);

        const res = await AdminService.changePassword(data);
        await getAdminProfile();

        return res;

    } catch (err) {

        console.log(err.response?.data);

    } finally {

        setLoading(false);

    }
};

return(
    <AdminContext.Provider value={{
        admin,
        loading,
        updateProfile,
        getAdminProfile,
        changePassword,
    }}>
        {children}
    </AdminContext.Provider>
)
}

export default AdminProvider
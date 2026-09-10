import { useState } from "react";
import { createContext } from "react";
import { useContext } from "react";
import * as AddressService from "../services/address.service"
import { useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { toast } from "react-toastify";


export const AddressContext = createContext()

function AddressProvider({children}){
    const  {user} =useContext(AuthContext)

    const [address,setAddress] = useState([])
    const [lastSavedAddressId, setLastSavedAddressId] = useState(null);
    const [loading,setLoading] = useState(false)

    const fetchAddresses = async()=>{
         try{
            setLoading(true)
        const res = await AddressService.getAddress()
        
          setAddress(res.data.addresses)
          } catch(err){
    console.log(err);
    console.log(err.response);
    console.log(err.response?.data);
}
        finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        if(user){
            fetchAddresses();
        }else{
            setAddress([])
        }
    },[user])

    const addAddress = async(data)=>{
        try{
            setLoading(true)
            const res = await AddressService.createAddress(data)
            let newAddressId = res?.data?.address?._id;
            await fetchAddresses()
            if (!newAddressId && address.length > 0) {
                const sorted = [...address].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                newAddressId = sorted[0]?._id;
            }
            if (newAddressId) {
                setLastSavedAddressId(newAddressId);
            }
            toast.success("Address saved!");
        }catch(err){
           toast.error(err.response?.data?.message || "Failed to save address");
           throw err;
        }finally{
            setLoading(false)
        }
    }
     const editAddress = async(id,data)=>{
        try{
            setLoading(true)
         await AddressService.updateAddress(id,data)
          await fetchAddresses()
          toast.success("Address updated!");
        }catch(err){
            toast.error(err.response?.data?.message || "Failed to update address");
            throw err;
        }finally{
            setLoading(false)
        }
    }
    const deleteAddress = async(id)=>{
        try{
            setLoading(true)
        await AddressService.deleteAddress(id)
          await fetchAddresses()
          toast.success("Address deleted!");
        }catch(err){
             toast.error(err.response?.data?.message || "Failed to delete address");
             throw err;
        }finally{
            setLoading(false)
        }
    }
return (
    <AddressContext.Provider
    value={{
        address,
        loading,
        lastSavedAddressId,
        setLastSavedAddressId,
        fetchAddresses,
        editAddress,
        addAddress,
        deleteAddress,

    }}>
        {children}
    </AddressContext.Provider>
)


}

export default AddressProvider;



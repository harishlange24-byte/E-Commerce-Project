import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router'
import Loader from './Loader'

const AdminRoutes = ({children}) => {
    const {user,loading} =useContext(AuthContext)

    if(loading){
        return <Loader/>
    }
     if(!user){
        return <Navigate to="/login" replace/>
    }

     if(user.role !== "admin"){
        return <Navigate to="/" replace/>
    }
   
  return children
}

export default AdminRoutes
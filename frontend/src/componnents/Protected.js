import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { UserContext } from './Context'

function Protected() {
  let {Auth} = useContext(UserContext)

  return (
    Auth?<Outlet/>:<Navigate to="/login"/>
  )
}

export default Protected
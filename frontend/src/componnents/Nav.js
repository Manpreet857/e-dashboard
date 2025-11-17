import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../index.css';
import { UserContext } from './Context';


function Nav() { 
  const {Auth, setAuth} = useContext(UserContext)
  let navigate = useNavigate()

    let user = JSON.parse(localStorage.getItem("users"))
    
  
const logout=()=>{
  setAuth(null)
localStorage.clear();
alert("logou done")
navigate("/Signup")

}

  return (
    <><nav><ul className='nav'>
    {Auth && (<>
    <Link to="/">Homea   </Link>
    <Link to="/addproduct">Add Products</Link>
    <Link onClick={logout} to="/Signup" >logout</Link>
    <Link to="/profile">profile</Link>
    <Link to="/products">Products</Link> 
</>  )}
    {!Auth && (<><Link to="/Signup">Signup</Link>
    <Link to="/login">Login</Link></>)}
  
</ul>    </nav></>
  )
}

export default Nav
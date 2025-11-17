import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from './Context'

function Login() {
 let navigate = useNavigate()
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  let {setAuth} = useContext(UserContext);
  
  const Submit = async function (e) {
// let navigate = useNavigate();
    e.preventDefault();
   try{ const data = await fetch("http://localhost:5100/login", {
      method:'post',
      body:JSON.stringify({ email, password }),
      headers:{
        'Content-type': 'application/json'
      },
    });
    
    let result = await data.json();
    if(result.succses){ alert("login succfuly"); 
      // console.log(result)
      const token = result.users.token;
     
      console.log("token=",token)
     navigate('/') 
    
  localStorage.setItem("user",JSON.stringify(result.users.user))
  localStorage.setItem("token",JSON.stringify(result.users.token))      

  let user = JSON.parse(localStorage.getItem("token"))|| null
  setAuth(user)
    }
 else{alert("Something went wrong, Email or password is incorract");  console.log(result)}
  }
  catch(error){
    console.log(error)
alert("error")
  }}
  return (
    <>
      <form onSubmit={Submit}>
        <label for="email">Email:</label>
        <input type="email" id="email" value={email} name="email" required onChange={(e) => setemail(e.target.value)} />

        <label for="password">Password:</label>
        <input type="password" id="password" value={password} name="password" required onChange={(e) => setpassword(e.target.value)} />

        <button className='bt'>Submit</button>
      </form>

    </>
  )
}

export default Login
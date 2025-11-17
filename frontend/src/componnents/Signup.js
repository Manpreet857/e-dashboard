import React, { useState } from 'react'
import '../index.css'
import { useNavigate } from 'react-router-dom'
function Signup() { 
  const navigate = new useNavigate();
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const Submit = async (e) => {
    console.log(name, email, password)
    e.preventDefault()
    let result = await fetch('http://localhost:5100/Signup', {
      method: 'post',
      body: JSON.stringify({ name, email, password }),
      headers: {
        'Content-type': 'application/json'
      },
    });
    result = await result.json();
    console.log(result)
   if(result){
    navigate('/'); 
    alert("Now go to login and do login")
   }
  
  }
  return (
    <>
      <form method="post" >
        <label for="name">Name:</label>
        <input type="text" id="name" value={name} name="name" required onChange={(e) => { setname(e.target.value); }} />

        <label for="email">Email:</label>
        <input type="email" id="email" value={email} name="email" required onChange={(e) => setemail(e.target.value)} />

        <label for="password">Password:</label>
        <input type="password" id="password" value={password} name="password" required onChange={(e) => setpassword(e.target.value)} />

        <button className='bt' onClick={Submit}>Submit</button>
      </form>
    </>
  )
}

export default Signup
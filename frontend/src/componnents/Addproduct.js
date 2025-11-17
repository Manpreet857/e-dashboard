import React, { useState } from 'react'

function Addproduct() {
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [company, setCompany] = useState("")
    const Submit = async (e) => {
        e.preventDefault();
        const userid = JSON.parse(localStorage.getItem("users")).user._id;
        
        // console.log(name,price,category,company,userid)
        try {
            let result = await fetch(("http://localhost:5100/addproduct"), {
                method: "post",
                body: JSON.stringify({name,price,category,company,userid}),
                headers: {
                    'Content-type': 'application/json'
                }
            })
            result = await result.json();

            if (result.succses) { alert("Product Added Succfully") }
            else { alert("Something went wrong") }
        } catch (error) { alert("Something went wrong *AA") }

    }
    return (
        <>
            <form onSubmit={Submit}>
                <label for="name">Name</label>
                <input type="text" value={name} name="name" required onChange={(e) => setName(e.target.value)} />

                <label for="price">price:</label>
                <input type="text" value={price} name="price" required onChange={(e) => setPrice(e.target.value)} />


                <label for="category">category:</label>
                <input type="text" value={category} name="category" required onChange={(e) => setCategory(e.target.value)} />

                <label for="company">company:</label>
                <input type="text" value={company} name="company" required onChange={(e) => setCompany(e.target.value)} />

                <button className='bt' >Submit</button>
            </form>
        </>
    )
}

export default Addproduct
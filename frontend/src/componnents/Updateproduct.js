import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Updateproduct() {
    const Navigate = useNavigate();
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [company, setCompany] = useState("")
    let params = useParams();
    useEffect(() => {
        const getproduct = async () => {
            let result = await fetch(`http://localhost:5100/product/${params.id}`);
            result = await result.json()
            if (result.succses) {
               
                setName(result.result.name)
                setPrice(result.result.price)
                setCategory(result.result.category)
                setCompany(result.result.company)


            }
            else { alert("Product details not found") }
        }
        getproduct();
    }, [params.id])
    const updateproduct = (async (e) => {
        e.preventDefault();
        console.log("Submitting updated data:", { name, price, category, company });
    let result = await fetch(`http://localhost:5100/product/${params.id}`,{
'method':'put',
body:JSON.stringify({name,price,company,category}),
headers:{
'Content-type':'application/json',
}
}
)
result = await result.json();
if(result.succses){
    alert('updated succsesfully');
    Navigate('/products');
}else alert("Update unsuccsesfully"); Navigate("/products")
    })
    return (
        <>
            <form >
                <label for="name">Name</label>
                <input type="text" value={name} name="name" required onChange={(e) => setName(e.target.value)} />

                <label for="price">price:</label>
                <input type="text" value={price} name="price" required onChange={(e) => setPrice(e.target.value)} />


                <label for="category">category:</label>
                <input type="text" value={category} name="category" required onChange={(e) => setCategory(e.target.value)} />

                <label for="company">company:</label>
                <input type="text" value={company} name="company" required onChange={(e) => setCompany(e.target.value)} />

                <button className='bt' onClick={updateproduct}  >SubmiT</button>
            </form>
        </>
    )
}



export default Updateproduct
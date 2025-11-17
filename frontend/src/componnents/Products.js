import React, { useContext, useEffect, useState } from 'react'
import '../index.css'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from './Context';
function Products() {
  const {Auth,setAuth} = useContext(UserContext)
  const navigate = useNavigate();
  const [products, setProducts] = useState([])
  useEffect(() => {
    getProducts();
  },[])
  const getProducts = async () => {
    let result = await fetch("http://localhost:5100/products", {
      headers: {
        "authorization": `Bearer ${JSON.parse(localStorage.getItem("token"))}`
      }
    })
    result = await result.json();

    if (result.succses) {
      setProducts(result.products)
    } else{
      alert("Session time out");
        setAuth(null)
      }

  }

  if (products) console.log(products);
  const deleteproduct = async (id) => {
    let result = await fetch(`http://localhost:5100/product/delete/${id}`, {
      method: 'delete',
      headers: {
        "authorization": `Bearer ${JSON.parse(localStorage.getItem("token"))}`
      }
    });
    result = await result.json()
    if (result.succses) {
      getProducts();
    }
    else {
      alert("Session time out");
        setAuth(null)
    }

  }
  const search = async (event) => {
    let key = event.target.value
    if (key !== "") {
      let result = await fetch(`http://localhost:5100/search/${event.target.value}`)
      result = await result.json();
      if (result) {
        setProducts(result)
      }
    }
    else getProducts();
  }

  return (
    <><div className='productlist'>
      <input onChange={search} type="text" placeholder="Search value here" />
      <ul>
        <li>Sr no.</li>
        <li>NAME</li>
        <li>PRICE</li>
        <li>CATEGORY</li>
        <li>COMPANY</li>
      </ul>
      {products.length > 0 ? products.map((product, i) => {
        return (<>
          <ul key={i}>
            <li>{i + 1}</li>
            <li>{product.name}</li>
            <li>{product.price}</li>
            <li>{product.category}</li>
            <li>{product.company}</li>
            <button onClick={() => { deleteproduct(product._id); }}>Delete</button>
            <Link to={"/updateproduct/" + product._id}>Update Products</Link>
          </ul>
        </>)
      }) : <h1>product not found</h1>}
    </div>
    </>
  )
}

export default Products
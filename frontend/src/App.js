
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Nav from './componnents/Nav';
import './index.css'
import Login from './componnents/Login'
import Signup from './componnents/Signup'
import Protected from './componnents/Protected';
import Addproduct from './componnents/Addproduct';
import Products from './componnents/Products'
import Updateproduct from './componnents/Updateproduct';
import { useContext } from 'react';
import { UserContext } from './componnents/Context';

function App() {
let{Auth}=useContext(UserContext);
  return (

    <div className="App">
      <BrowserRouter>
        <Nav />
        <Routes>
        {Auth&&(
          <Route element={<Protected/>}>     
            <Route path="/" element={<h5>i am home page</h5>} />
            <Route path="/addproduct" element={<Addproduct/>} />
            <Route path="/products" element={<Products/>}/>
            <Route path="/updateproduct/:id" element={<Updateproduct/>} />
            <Route path="/logout" element={<h5>i am logout prodcts page</h5>} />
            <Route path="/profile" element={<h5>i am profile prodcts page</h5>} />

          </Route>
         )}  

          {!Auth &&( <><Route path="/Signup" element={<Signup />} />
          <Route path="/login" element={<Login />} /></>)}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

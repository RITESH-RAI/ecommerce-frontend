
import React,{useContext} from 'react'
import AppContext from './context/Appcontext'
import ShowProduct from './components/product/showproduct'
import{BrowserRouter as Router,Routes,Route} from'react-router-dom'
import ProductDetail from './components/product/ProductDetail'
import Navbar from './components/Navbar'
import SearchProduct from './components/product/SearchProduct'
import Register from './components/user/register'
 import { ToastContainer, toast } from "react-toastify";
 import "react-toastify/dist/ReactToastify.css";
 import Login from './components/user/login'
import Profile from './components/user/Profile'
 import Cart from './components/Cart'
import Address from './components/Address'
import Checkout from './components/checkout'
import OrderConfirmation from './components/orderConfirmation'
 const App = () => {
// const {data}=useContext(AppContext)
  return (
    <Router>
      <Navbar/>
        <ToastContainer />
      <Routes>
        <Route path='/'element={<ShowProduct/>}/>
        
        <Route path="/product/search/:term" element={<SearchProduct/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
                <Route path='/register' element={<Register/>}/>
                  <Route path='/login' element={<Login/>}/>
                   <Route path='/profile' element={<Profile/>}/>
                    <Route path="/cart" element={<Cart />} />
        <Route path="/shipping" element={<Address />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/oderconfirmation" element={<OrderConfirmation />} />
      </Routes>
    
    </Router>
  )
}

export default App

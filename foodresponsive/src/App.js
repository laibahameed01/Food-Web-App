import './App.css';
import { useState } from 'react';
import {Header} from './Components/Pages/Header/Header';
import  Navbar  from './Components/Pages/Navbar/Navbar';
import {Home} from './Components/Pages/Home/Home'
import Footer from './Components/Pages/Footer/Footer';
import {Menu} from './Components/Pages/Menu/Menu';
import EndDiv from './Components/Pages/Enddiv/EndDiv';
import { Gallery} from './Components/Pages/Gallery/Gallery';
import { Desserts } from './Components/Pages/Categories/Desserts';
import { Cooking } from './Components/Pages/Categories/Cooking';
import { Brunch } from './Components/Pages/Categories/Brunch';
import Login from './Components/Firebase/Login';
import { Route, Routes } from 'react-router-dom';
import ProductDetail from '../src/Components/Pages/singleItem'
import Cart from './Components/Pages/Cart/Cart'
import Checkout from './Components/Pages/Checkout/Checkout'
import {PlaceOrder} from './Components/Pages/PlaceOrderpage/PlaceOrder'


import {Testing} from './Components/Testing/Swiper'

function App() {


  return (    
      <>
          
           <Header />
      <Navbar />
      
          <Routes>
              <Route path='/' element={<Login />} />
              <Route path='/Home' element={<Home />} />
              <Route path='/Menu' element={<Menu />} />
              <Route path='/Desserts' element={<Desserts />} />
              <Route path='/Cooking' element={<Cooking />} />
              <Route path='/Brunch' element={<Brunch />} />
              <Route path='/Gallery' element={<Gallery />} />
              <Route path='/singleitem/:id' element={<ProductDetail/>}/>
              <Route path='/Cart' element={<Cart/>}/>
              <Route path='/Checkout' element={<Checkout/>}/>
              <Route path='/PlaceOrder' element={<PlaceOrder/>}/>
              <Route path='/swiper' element={<Testing/>}/>
          </Routes>
          <EndDiv/>
          <Footer />
          

      </>
  );
}

export default App;
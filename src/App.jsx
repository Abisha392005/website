import React from 'react'
import './App.css';
import Home from './Components/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Components/Menu';
import Contact from './Components/Contact';
import Cart from './Components/Cart';
import NavigationBar from './pages/NavigationBar';

const App = () => {
  return (
    <div>
    
  <BrowserRouter>
  <NavigationBar/>
    <Routes>
      
      <Route path="/" element={<Home/>} />
      <Route path="/menu" element={<Menu/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/cart" element={<Cart/>} />
     
    </Routes>
  </BrowserRouter>
    </div>
    
  )
}

export default App;
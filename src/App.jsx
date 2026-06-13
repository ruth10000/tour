import { Routes, Route } from "react-router-dom"
import Home from './components/home'
import Tours from "./components/tour"
import About from "./components/about";
import Contact from "./components/contact";
import Packages from "./components/packages";
import Navbar from "./components/navbar";
import { useState } from "react";
import "./App.css"

function App() {


  return (
    <>
    
 <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home  />} />
      <Route path="/tours" element={<Tours />} />    
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />  
      <Route path="/packages" element={<Packages />} />
     
     

    </Routes>

    </>
     
  
  )
}

export default App




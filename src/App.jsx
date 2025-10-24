import { useState } from 'react'
import 'animate.css'
import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Teachers from './components/Teachers'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Holidays from './components/Holidays'
import Admission from './components/Admission'
import NotFound from './components/NotFound'


const App = () => {
  return (
    <BrowserRouter> 
       <Routes>
        <Route path="/" element={<Home />} /> 
        {/* <Route path="navbar" element={<Navbar />} /> */}
         <Route path="/teachers" element={<Teachers />} />
         <Route path="/Gallery" element={<Gallery />} />
        <Route path="/Holidays" element={<Holidays />} />
          <Route path="/contact" element={<Contact />} />
       <Route path="/Admission" element={<Admission />} />        
        <Route path="footer" element={<Footer />} />
        <Route path="*" element={<NotFound />} />

      
        </Routes>
       
    
    </BrowserRouter>
   
  )
}

export default App
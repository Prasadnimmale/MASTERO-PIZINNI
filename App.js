import React from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Shop from './components/Shop'
import Menu from './components/Menu'
import Client from './components/Client'
import Price from './components/Price'
import Contact from './components/Contact';
import AboutPage from './components/AboutPage';

function App() {
  return (
    <>
      

      <Routes>
        <Route 
          path="/" 
          element={
            <>
            <Navbar />
              <Header />
              <About />
              <Shop />
              <Menu />
              <Client />
              <Price />
            </>
          } 
        />
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App

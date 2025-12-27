import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './Pages/Homepage' 
import './App.css'
import Blogpage from './Pages/Blogpage'

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/blog" element={<Blogpage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

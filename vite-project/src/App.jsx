import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

import {BrowserRouter,Routes,Route} from "react-router-dom"
import Movie from './components/Movie'
import Watchlist from './components/Watchlist'
import Baner from './components/Baner'

function App() {
 
  return (
    <>
  <BrowserRouter>
   <Navbar/>
  
  <Routes>
    
    <Route path='/' element={ <> <Baner/><Movie/></>}></Route>
    <Route path='/Watchlist' element={<Watchlist/>}></Route>
 
  
  </Routes>
  </BrowserRouter>
     
     
    </>
  )
}

export default App

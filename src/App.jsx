import { useState } from 'react'
import Home from './pages/Home'
import MovieCard from "./components/MovieCard";
import { Routes, Route } from "react-router-dom"
import './css/App.css'
import Favorite from './pages/Favorites'
import NavBar from './components/NavBar';
import { MovieProvider } from './contexts/MovieContext';

function App() {

  return (
    <MovieProvider>
      <NavBar />
      <main className='main-cont' >
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorite />} />
        </Routes>
      </main >
    </MovieProvider>

  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hello from './components/Hello'
import Dashboard from './components/Dashboard'
import AboutUs from './components/AboutUs'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/hello' element={<Hello/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/about-us' element={<AboutUs/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Hero } from './components/sections/Hero'
import { Features } from './components/sections/Features'
import { Navbar } from './components/layout/NavBar'
import { Pricing } from './components/sections/Pricing'
import { Ticker } from './components/sections/Ticker'
import { LogoCloud } from './components/sections/LogoCloud'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
        <Hero/>
        <Features/>
        <Pricing/>
        <LogoCloud/>
    </>
  )
}

export default App

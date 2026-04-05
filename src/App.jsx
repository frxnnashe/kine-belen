import { useState } from 'react'
import Navbar from './components/navbar'
import HeroSection from './components/HeroSection'
import AboutMe from './components/aboutme'
import SpecialtiesSection from './components/ServiciosDestacados'
import Ubicacion from './components/ubicacion'
import Footer from './components/footer'

function App() {
  return (
    <>
    <Navbar/>
    <HeroSection />
    <AboutMe/>
    <SpecialtiesSection/>
    <Ubicacion/>
    <Footer/>
    </>
  ) 
}

export default App

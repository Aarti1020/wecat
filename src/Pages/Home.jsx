import React from 'react'
import Header from '../Components/Header'
import Detail from '../Components/Detail'
import About from '../Components/About'
import Type from '../Components/Type'
import Qualities from '../Components/Qualities'
import Process from '../Components/Process'
import Project from '../Components/Project'
import Project2 from '../Components/Project2'
import Project3 from '../Components/Project3'
import Strategy from '../Components/Strategy'
import Reviews from '../Components/Reviews'
import Footer from '../Components/Footer'
import '../Styles/home.css'

function Home() {
  return (
    <div className='home'>
        <Header/>
        <Detail/>
        <About/>
        <Type/>
        <Qualities/>
        <Process/>
        <Project/>
        <Project2/>
        {/* <Project3/> */}
        <Strategy/>
        <Reviews/>
        <Footer/>
    </div>
  )
}

export default Home

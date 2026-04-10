import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import AboutComp from '../Components/AboutComp'
import '../Styles/aboutpage.css'

function About() {
  return (
    <div className='abpage'>
      <div className='sticky-header'>
        <Header/>
      </div>
        <AboutComp/>
        <Footer/>
    </div>
  )
}

export default About

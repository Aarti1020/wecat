import React from 'react'
import Header from '../Components/Header'
import Type from '../Components/Type'
import Footer from '../Components/Footer'
import '../Styles/services.css'

function Services() {
  return (
    <div className='services'>
      <div className='sticky-header'>
        <Header/>
      </div>
      <Type/>
      <Footer/>
    </div>
  )
}

export default Services

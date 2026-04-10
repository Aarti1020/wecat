import React from 'react'
import '../Styles/packages.css'
import Header from '../Components/Header'
import Project from '../Components/Project'
import Project2 from '../Components/Project2'
import Project3 from '../Components/Project3'
import Footer from '../Components/Footer'

function Packages() {
  return (
    <div className='packages'>
      <div className='sticky-header'>
        <Header/>
      </div>
        <Project/>
        <Project2/>
        {/* <Project3/> */}
        <Footer/>
    </div>
  )
}

export default Packages

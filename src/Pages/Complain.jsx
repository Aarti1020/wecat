import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import ComplainComp from '../Components/ComplainComp'
import '../Styles/complain.css'

function Complain() {
  return (
    <div className='complain'>
      <div className='sticky-header'>
        <Header/>
      </div>
      <ComplainComp/>
      <Footer/>
    </div>
  )
}

export default Complain

import React from 'react'
import Header from '../Components/Header'
import ReviewComp from '../Components/ReviewComp'
import Footer from '../Components/Footer'
import '../Styles/reviewpage.css'


function ReviewPage() {
  return (
    <div className='myrpage'>
      <div className='sticky-header'>
        <Header/>  
      </div>
      <ReviewComp/>
      <Footer/> 
    </div>
  )
}

export default ReviewPage

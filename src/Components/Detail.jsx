import React from 'react'
import '../Styles/detail.css'
import { Typewriter } from 'react-simple-typewriter';
import { useNavigate } from 'react-router-dom'

function Detail() {
  const navigate = useNavigate();
  return (
    <div className='detail'>
      <p className='head'>
          <Typewriter
            words={['We are trusted specialists in connecting people with real and proven online work opportunities.']}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={20}
            deleteSpeed={20}
            delaySpeed={5000}
          />
      </p>
      <p className='content'>Our experts design reliable job programs backed by solid research and insights. In today’s fast-growing digital space, around 75% of online job offers are fake, leading to wasted time and financial loss. Our mission is to guide individuals toward the genuine 25% that truly generate results. We provide verified and updated job listings so users can avoid scams with confidence. Thousands have already built steady income streams through our guidance. Every company we recommend is carefully screened to ensure real payouts. Whether you want part-time work for extra income or full-time online stability, you can earn safely from anywhere. Our aim is to save your time, protect your energy, and build a path to long-term financial security.</p>
      <div className='btns'>
        <button className='btn1' onClick={() => navigate('/services')}>Get Started</button>
        <button className='btn2' onClick={() => navigate('/packages')}>View Plans</button>
      </div>
    </div>
  )
}

export default Detail
import React from 'react'
import { FaPaperPlane, FaLayerGroup, FaAward, FaPeace } from 'react-icons/fa';
import '../styles/about.css'

function About() {
  return (
    <div className='about'>
        <h2><u>About Us</u></h2>
        <div className='in-about'>
            <h3>8+ Years of Trust and Excellence</h3>
            <p><span style={{color:'#3A0D2E'}}>Wecat Management Solutions</span> is a 
                <b>reputable and reliable research and development organization</b>, 
                specializing in <b>Real, Unique, Genuine, and Legitimate ONLINE HOME JOBS</b>. 
                With more than <b>8 years of proven experience</b>, we are pioneers in providing 
                <b> authentic online job opportunities</b> not only in India but also worldwide. 
                Our expertise lies in <b>designing effective job programs</b> based on years of 
                in-depth research. In today’s digital era, nearly <b>75% of online job offers are fraudulent</b>, 
                leading to wasted money and valuable time. Based on our extensive experience, only 
                <b>25% of companies are truly genuine</b>. At <span style={{color:"#3A0D2E"}}>Isimple Solutions</span>, 
                our mission is to deliver <b>accurate, verified, and up-to-date information</b> to protect individuals 
                from online scams.
                <br/><br/>
                Over the years, we have successfully guided <b>thousands of online workers</b> toward 
                <b>real and rewarding income opportunities</b>. By carefully analyzing and sorting companies 
                that genuinely pay, we ensure that our users connect only with <b>trusted platforms</b>. 
                <span style={{color:'#3A0D2E'}}>Wecat Management Solutions</span> is committed to sharing 
                <b>legitimate job opportunities</b> with people who are serious about earning online. 
                Whether <b>part-time</b> or <b>full-time</b>, our opportunities enable individuals to generate income 
                <b>from anywhere in the world</b>. Our ultimate goal is to <b>save time, protect effort, and empower job seekers</b> 
                to achieve <b>financial stability</b> and enjoy a <b>prosperous lifestyle</b>.
            </p>
        </div>
        <div className='features'>
            <div className='in-data'>
                <FaPaperPlane className='icon'/>
                <p>Top Platform with Over 1000 Satisfied Working Professionals.</p>
            </div>
            <div className='in-data'>
                <FaLayerGroup className='icon'/>
                <p>We offer a full money-back guarantee within the specified timeframe.</p>
            </div>
            <div className='in-data'>
                <FaAward className='icon'/>
                <p>We aim to expand our business and reach users all over the World.</p>
            </div>
            <div className='in-data'>
                <FaPeace className='icon'/>
                <p>Our customer support is available 24/7, providing robust assistance.</p>
            </div>
        </div>
    </div>  
  )
}

export default About

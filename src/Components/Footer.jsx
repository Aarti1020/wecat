import React, { useState } from 'react'
import '../Styles/footer.css'
import { FaWhatsapp, FaEnvelope, FaMapMarker, FaAngleRight} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Footer() {
  const navigate = useNavigate();
  return (
    <div className='footer'>
      <div className='in-footer'>
        <div className='myalert'>
          <h2>Note:</h2>
          <div className='in-myalert'>
            <div className='getalerts'>
              <FaAngleRight className='symbol'/>
              <p>PAYMENT SHOULD ALWAYS BE DONE ON OUR OFFICIAL BANKING NAME “Wecat Management Solutions” OUR LINKED PAYMENT PARTNERS - MSWIPE & BIJILIPAY</p>
            </div>
            <div className='getalerts'>
              <FaAngleRight className='symbol'/>
              <p>(On scanning MSWIPE & BIJILIPAY Scanner/UPI ID - Company name “Wecat Management Solutions” will be displayed & then proceed for further payments)</p>
            </div>
            <div className='getalerts'>
              <FaAngleRight className='symbol'/>
              <p>OUR EXECUTIVES WILL ONLY SHARE SCANNER/UPI ID - DISPLAYING (when scanned) “Wecat Management Solutions”</p>
            </div>
            <div className='getalerts'>
              <FaAngleRight className='symbol'/>
              <p>IF ANY PERSONAL NAMES GETS DISPLAYED PRETENDING TO BE OFFICIALS THEN DON’T PROCEED FURTHER AS HE/SHE ARE NOT US & NOR LINKED WITH OUR FIRM.</p>
            </div>
            <div className='getalerts'>
              <FaAngleRight className='symbol'/>
              <p>IF ANY PAYMENT RELATED QUERY CONTACT OUR CHAT SUPPORT FOR JOINING GUIDANCE.</p>
            </div>

          </div>
        </div>

        <div className='support'>
          <h2>Support</h2>

          <div className='in-support'>
            <FaWhatsapp className='mytags' />
            <a href="https://wa.me/919076033315" target="_blank" rel="noopener noreferrer">
              +91 9076033315
            </a>
          </div>

          <div className='in-support'>
            <FaEnvelope className='mytags' />
            <a href="mailto:info@wecatmanagement.com">
              info@wecatmanagement.com
            </a>
          </div>

          <div className='in-support'>
            <FaMapMarker className='mytags' />
           <a
              href="https://www.google.com/maps/search/417,+B+Wing,+Mittal+Tower,+M+G+Road,+Bangalore+-+560001"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              417, B Wing, Mittal Tower, M G Road,
              <br />
              Bangalore - 560001
            </a>
          </div>
        </div>


        <div className='legalities'>
          <h2 className='onme' onClick={() => navigate('/complain')}>Submit Complain(if any)</h2>
          <p>Complaints Will be solved within 3 Working Days.</p>
          {/* <a 
            href="/ISIMPLE CIN CERTIFICATE.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className='onme' 
            style={{ textDecoration: 'none', color: 'black' }}>
              Company Legal Document CIN
          </a> */}
          <p>Copyright © 2025 Wecat Management Solutions All Rights Reserved</p>
        </div>
      </div>
      
    </div>
  )
}

export default Footer

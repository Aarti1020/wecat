import React,{useState} from 'react'
import '../styles/project.css'
import ProjectProp from '../Props/ProjectProp';
import EnquiryModal3 from '../Models/EnquiryModal3'

function Project3() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  
  const handleAccessClick = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };
  
  const closeModal = () => {
    setShowModal(false);
  };
  return (
    <div className='inclusive1'>
      <h3 id='vip'>Bank Captcha Verifier</h3>
      <div className='pricingdiv1'>
        <ProjectProp
          proj="Bank Captcha Verifier"
          title="Gold"
          price="₹ 1999/-"
          access="Buy Now!"
          description={[
            "Captcha Count: 15000",
            "Contact Duration : 06 Month",
            "Skip Accuracy: 0%",
            "Freelancer Fee: Rs.1999/-",
            "Per Captcha Amount: Rs 1/-",
            "Work Duration: 1 Month",
            "Payment : Rs. 15,000/-",
            "System: Smart Phone Or Pc"
          ]}
          onAccessClick={handleAccessClick}
        />


        <ProjectProp
          proj="Bank Captcha Verifier"
          discount="35% Off"
          title="Diamond"
          ip="₹ 6000"
          price="₹ 3999/-"
          access="Buy Now"
          className="highlight"
          description={[
            "Captcha Count: 15000",
            "Contract Duration: 33 Months",
            "Skip Accuracy: 0%",
            "Freelancer Fee: Rs.3,999/-",
            "Per Captcha Amount: Rs 3/-",
            "Work Duration: 1 Month",
            "Payment: Rs. 45,000/-",
            "System: Smart Phone Or Pc",
          ]}
          onAccessClick={handleAccessClick}
        />


        <ProjectProp
          proj="Bank Captcha Verifier"
          title="VIP"
          price="₹ 2999/-"
          access="Buy Now!"
          description={[
            "Captcha Count: 15000",
            "Contract Duration: 12 Months",
            "Skip Accuracy: 0%",
            "Freelancer Fee: Rs.2,999/-",
            "Per Captcha Amount: Rs 1.5/-",
            "Work Duration: 1 Month",
            "Payment: Rs. 22,500/-",
            "System: Smart Phone Or Pc",
          ]}
          onAccessClick={handleAccessClick}
        />

      </div>
      {showModal && (
        <EnquiryModal3
          show={showModal}
          selectedPlan={selectedPlan}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default Project3

import React, { useState } from 'react'
import '../styles/project.css'
import ProjectProp from '../Props/ProjectProp';
import EnquiryModal from '../Models/EnquiryModal';


function Project() {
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
      <h2><u>Plans & Pricing</u></h2>
      <h3 id='vip'>Digital Documentation</h3>
      <div className='pricingdiv1'>
        <ProjectProp
          proj="Digital Documentation"
         
          title="Basic"
          price="₹ 1999/-"
          access = "Buy Now!"
          description={[
            "Pages: 100 Pages",
            "Accuracy Required: 80.00%",
            "Max Errors Accepted: 20.00%",
            "Earning Per Page: Rs. 200.00/-",
            "Freelancer Fee: Rs. 1,999/-",
            "Minimum Submission: 80 Pages",
            "Work Duration: 15 Days",
            "Payment : Rs. 20,000/-"
          ]}
          onAccessClick={handleAccessClick}
        />
  
          <ProjectProp
          proj="Digital Documentation"
          discount="35% Off"
          title="Professional"
          ip="₹ 6000"
          price="₹ 3999/-"
          access="Buy Now!"
          description={[
            "Pages: 200 Pages",
            "Accuracy Required: 50.00%",
            "Max Errors Accepted: 50.00%",
            "Earning Per Page: Rs. 200.00/-",
            "Freelancer Fee: Rs. 3,999/-",
            "Minimum Submission: 180 Pages",
            "Work Duration: 30 Days",
            "Payment: Rs. 40,000/-"
          ]}
          className="highlight"
          onAccessClick={handleAccessClick}
        />
        

        <ProjectProp
          proj="Digital Documentation"
          title="Advanced"

          price="₹ 2999/-"
          access = "Buy Now!"
          description={[
            "Pages: 150 Pages",
            "Accuracy Required: 70.00%",
            "Max Errors Accepted: 30.00%",
            "Earning Per Page: Rs. 200.00/-",
            "Freelancer Fee: Rs. 2,999/-",
            "Minimum Submission: 130 Pages",
            "Work Duration: 30 Days",
            "Payment: Rs. 30,000/-"
          ]}
          onAccessClick={handleAccessClick}
        />

      </div>
      {showModal && (
      <EnquiryModal
        selectedPlan={selectedPlan}
        onClose={closeModal}
      />
      )}
    </div>
  )
}

export default Project

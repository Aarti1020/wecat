import React,{useState} from 'react'
import '../styles/project.css'
import ProjectProp from '../Props/ProjectProp';
import EnquiryModal2 from '../Models/EnquiryModal2'

function Project2() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  
  const handleAccessClick = (plan, project) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };
  
  const closeModal = () => {
    setShowModal(false);
  };
  return (
    <div className='inclusive1'>
      <h3 id='vip'>Records Management</h3>
      <div className='pricingdiv1'>
        <ProjectProp
          proj="Records Management"
          title="Basic"
          price="₹ 1999/-"
          access="Buy Now!"
          description={[
            "Total Forms: 2000",
            "Accuracy Required: 80.00%",
            "Max Errors Accepted: 20.00%",
            "Earning Per Form: Rs. 10.00/-",
            "Freelancer Fee: Rs. 1,999/-",
            "Minimum Submission: 1800 Forms",
            "Work Duration: 15 Days",
            "Payment : Rs. 20,000/-",
          ]}
          onAccessClick={handleAccessClick}
        />
 

        <ProjectProp
          proj="Records Management"
          discount="35% Off"
          title="Professional"
          ip="₹ 6000"
          price="₹ 3999/-"
          access="Buy Now"
          className="highlight"
          description={[
            "Total Forms: 3500",
            "Accuracy Required 50.00%",
            "Max Errors Accepted: 50.00%",
            "Earning Per Form: Rs. 10.00/-",
            "Freelancer Fee: Rs. 3,999/-",
            "Minimum Submission: 3300 Forms",
            "Work Duration: 30 Days",
            "Payment: Rs. 35,000/-"
          ]}
          onAccessClick={handleAccessClick}
        />


        <ProjectProp
          proj="Records Management"
          title="Advanced"
          price="₹ 2999/-"
          access="Buy Now!"
          description={[
            "Total Forms: 3000",
            "Accuracy Required: 70.00%",
            "Max Errors Accepted: 30.00%",
            "Earning Per Form: Rs. 10.00/-",
            
            "Freelancer Fee: Rs. 2,999/-",
            "Minimum Submission: 2800 Forms",
            "Work Duration: 30 Days",
            "Payment: Rs. 30,000/-"
          ]}
          onAccessClick={handleAccessClick}
        />

      </div>
      {showModal && (
        <EnquiryModal2
          show={showModal}
          selectedPlan={selectedPlan}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default Project2
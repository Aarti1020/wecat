import React from 'react';
import DataProp from '../props/DataProp';
import '../Styles/type.css';

function Type() {
  return (
    <div className='type'>
      <h2><u>Project Details</u></h2>
      <div className='demo-data'>
        <DataProp 
          title="DIGITAL DOCUMENTATION PROJECTS" 
          description={[
            "Perfect for individuals seeking remote work.",
            "High-income potential from the comfort of your home.",
            "Ideal for candidates with minimal qualifications.",
            "Work remotely with flexible hours."
          ]}
        />

        <DataProp 
          title="RECORDS MANAGEMENT PROJECT"
          description={[
            "Offered by Isimple Solutions, a reputed freelancing platform.",
            "Online Form Filling jobs reduce office workload.",
            "Help expedite customer/client tasks efficiently.",
            "1 billion+ forms need to be completed globally every day."
          ]}
        />

       
      </div>
    </div>
  );
}

export default Type;

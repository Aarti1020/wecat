import React, { useState, useEffect } from 'react';
import '../styles/enquirymodal.css'


function EnquiryModal({ show, onClose, selectedPlan }) {
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [number, setNumber] = useState('');
    const [numberError, setNumberError] = useState('') 
    const [selectedProject, setSelectedProject] = useState('Data Conversion');
    const [plan, setPlan] = useState(selectedPlan);

    useEffect(() => {
        setPlan(selectedPlan);
    }, [selectedPlan]);


    const handleSend = async(e) => {

        e.preventDefault();
        setNameError('');
        setNumberError('');

        if(name === '' || number === ''){
            alert('Please Fill All the Fields');
            return;
        }
        else if(number.length<10){
            setNumberError('Number Length should be 10');
            return;
        }

        const formData = new FormData();
        formData.append('access_key','e3ead3b6-1d1e-4955-ad43-c1d4e4c68486')
        formData.append('name',name);
        formData.append('phone',number);
        formData.append('project',selectedProject);
        formData.append('plan',plan);

        try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      if (result.success) {
        alert('Form submitted successfully!');

        setName('');
        setNumber('');
        setSelectedProject('Digital Documentation');
        setPlan(selectedPlan || 'Silver');
        onClose();
      } else {
        alert('Form submission failed. Please try again.');
      }
    } 
    catch (error) {
      console.error('Submission error:', error);
      alert('An error occurred. Please try again later.');
        }
    };


    return (
        <div className='modal-backdrop'>
        <div className='modal-box'>
            <h2>WeCat Management Solutions</h2>
            <form className='modal-box1' onSubmit={handleSend}>
            <input
            type='text'
            placeholder='Enter Name'
            value={name}
            name='name'
            onChange={(e) => setName(e.target.value)}
            required
            />

            <input
            type='tel'
            placeholder='Enter Phone Number'
            value={number}
            name='number'
            onChange={(e) => setNumber(e.target.value)}
            required
            />
            {numberError && <p className='error'>{numberError}</p>}

            <select
            id='project'
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            >
            <option value="digital Management">Digital Documentation</option>
            <option value="Records Management">Excel Management</option>
            {/* <option value="Bank Captcha Verifier">Bank Captcha Verifier</option> */}
            </select>

            <select
            id='plan'
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            >
            <option value="Basic">Basic</option>
            <option value="Professional">Professional</option>
            <option value="Advanced">Advanced</option>
            </select>

            <div className='modal-actions'>
            <button onClick={onClose}>Cancel</button>
            <button>Submit</button>
            </div>
            </form>
        </div>
        </div>
    );
    }

    export default EnquiryModal;
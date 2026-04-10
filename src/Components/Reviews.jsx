import React from 'react'
import '../Styles/reviews.css'
import '../props/ReviewProp'
import { FaStar } from 'react-icons/fa';
import google from '../assets/google.png';
import ReviewProp from '../props/ReviewProp';
import vishal from '../assets/vishal.jpg'
import sakshi from '../assets/sakshi.jpg'
import sonali from '../assets/sonali.jpg'
import vaishnavi from '../assets/vaishnavi.jpg'
import sahil from '../assets/sahil.jpeg'
import review7 from '../assets/review7.jpg'
import ava1 from '../assets/2.jpeg'
import ava2 from '../assets/9.jpeg'
import ava3 from '../assets/48.jpeg'
import ava4 from '../assets/49.jpeg'

function Reviews() {
  return (
    <div className='reviewdiv'>
      <h2><u>Reviews</u></h2>
      <div className='grow'>
        <ReviewProp icon={google}
        content="A trustworthy platform—easy onboarding and genuine work opportunities."
        ratings={<FaStar/>}
        image={sakshi}
        name="Divya Mehta"/>

        <ReviewProp icon={google}
        content="I appreciate how smooth and transparent the entire process is, from applying to getting paid."
        ratings={<FaStar/>}
        image={sonali}
        name="Sakshi Ghorpade"/>

        <ReviewProp icon={google}
        content="The support team is quick to respond and the projects are legit. Great experience so far."
        ratings={<FaStar/>}
        image={vaishnavi}
        name="Vaishnavi Chouhan"/>

        <ReviewProp icon={google}
        content="One of the few freelancing sites that actually delivers on its promises. Highly recommended."
        ratings={<FaStar/>}
        image={sahil}
        name="Sahil Malik"/>

      </div>

    </div>
  )
}

export default Reviews
import React from 'react';
import logo from '../assets/avataaars.svg'
import "../Home/Home.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { width } from '@fortawesome/free-solid-svg-icons/fa0';




export default function Home() {

  return (
    <>
      <div className='home-content w-100 vh-100 d-flex flex-column justify-content-center align-items-center text-white'>

<div className="home-image mb-4">
    <img src={logo} alt="" className='w-100 '/>
</div>
<h3 className='mb-2'>
    START FRAMEWORK
</h3>


<div className='d-flex justify-content-center align-items-center my-2'>
  <div className="line me-3 bg-white"></div>
        <FontAwesomeIcon icon={faStar} />
  <div className="line ms-3 bg-white"></div>
</div>


<p>Graphic Artist - Web Designer - Illustrator
</p>
      </div>

    </>
  )
}

import React from 'react'
import "../Footer/Footer.css"
import { FaFacebook, FaFacebookF, FaGlobe, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { LiaLinkedin } from 'react-icons/lia';


export default function Footer() {
  return (
    <>
     <footer>

<div className="footer-info py-5">
  <div className="container">
    <div className="row">

      <div className="col-sm-6 col-lg-4">
        <h4 className='text-center'>LOCATION</h4>
        <p className='text-center'>2215 John Daniel Drive</p>
        <p className='text-center'>Clark, MO 65243</p>
      </div>

      <div className="col-sm-6 col-lg-4">
         <h4 className='text-center '>ABOUT THE WEB</h4>
         <div className="about-icons text-center mt-3 mb-5">
          
            <i className=' me-2 p-1 fs-5'>
              <FaFacebookF />
            </i>
            <i className=' me-2 p-1 fs-5'>
              <FaLinkedin />
            </i>
            <i className=' me-2 p-1 fs-5'>
              <FaTwitter />
            </i>
            <i className=' me-2 p-1 fs-5'>
              <FaGlobe />
            </i>

         </div>
      </div>
      <div className="col-sm-6 col-lg-4">
 <h4 className='text-center'>ABOUT FREELANCER</h4>
        <p className='text-center'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
      </div>
    </div>
  </div>
</div>

<div className="footer-end">
  <p className='text-center text-white py-3'>Copyright © Your Website 2021</p>
</div>

      </footer> 



    </>
  )
}

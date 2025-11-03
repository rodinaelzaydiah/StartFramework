import React from 'react'

import "../Contact/Contact.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  return (
    <>
    <div className="container mt-5 py-5">

 <h3 className='text-center mt-5 fw-bold'>CONTACT SECTION</h3>

      <div className='d-flex justify-content-center align-items-center mt-2 mb-4'>
  <div className="line2 me-3 bg-black"></div>
        <FontAwesomeIcon icon={faStar} />
  <div className="line2 ms-3 bg-black"></div>
</div>

      <form action="" className='contact  d-flex flex-column text-center mx-auto w-50'>

        <label htmlFor="">
          <input type="text" placeholder='UserName ' className=' w-100 border rounded-bottom-3 border-top-0 border-start-0 border-end-0 mb-5 ps-3 pb-2'/>
        </label>
        <label htmlFor="">
          <input type="text" placeholder='UserAge' className=' w-100 border rounded-bottom-3 border-top-0 border-start-0 border-end-0 mb-5 ps-3 pb-2'/>
        </label>
        <label htmlFor="">
          <input type="text" placeholder='UserEmail' className=' w-100 border rounded-bottom-3 border-top-0 border-start-0 border-end-0 mb-5 ps-3 pb-2'/>
        </label>
        <label htmlFor="">
          <input type="text" placeholder='UserPassword' className=' w-100 border rounded-bottom-3 border-top-0 border-start-0 border-end-0 mb-5 ps-3 pb-2'/>
        </label>
                          <button className='button px-0 border-0 w-25 py-2 rounded-2 text-white '>Send Message</button>


      </form>


    </div>

     
    </>
  )
}

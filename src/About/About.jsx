import React from 'react'
import "../About/About.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function About() {
  return (
    <>
      <div className='about-content text-center d-flex justify-content-center align-items-center text-white vh-100 w-100 pt-5'>
        <div className="container">
                  <h3 className='text-bolder '>ABOUT COMPONENT</h3>

<div className='d-flex justify-content-center align-items-center mt-3 mb-5'>
  <div className="line me-3 bg-white"></div>
        <FontAwesomeIcon icon={faStar} />
  <div className="line ms-3 bg-white"></div>
</div>

          <div className="row">
            <div className="col-lg-6 mb-sm-4">
              <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
            <div className="col-lg-6">
              <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

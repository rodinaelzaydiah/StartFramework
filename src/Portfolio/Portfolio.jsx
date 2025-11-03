import React from 'react'
import image from '../assets/poert1.png'
import image1 from '../assets/port2.png'
import image2 from '../assets/port3.png'
import "../Portfolio/Portfolio.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faStar } from "@fortawesome/free-solid-svg-icons";

export default function Portfolio() {
  return (
    <>

<div className="container mt-5 pt-5">
    <h2 className='text-center fw-bold fs-3 mt-5'>PORTFOLIO COMPONENT </h2>
<div className='d-flex justify-content-center align-items-center mt-2 mb-5'>
  <div className="line3 me-3 bg-black"></div>
        <FontAwesomeIcon icon={faStar} />
  <div className="line3 ms-3 bg-black"></div>
</div>


    <div className="container mb-5">
      <div className="row my-3">

<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
        <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">

 <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
                    <img src={image1} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image2} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>


      </div>
      <div className="row my-3">

<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image2} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image1} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>





      </div>
      <div className="row my-3">

<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image1} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image2} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>
<div className="outer col-sm-6 col-md-4 overflow-hidden position-relative">

    <div className="img-container">
         <div className="layer d-flex flex-column justify-content-center align-items-center fs-1 fw-bolder border rounded-3">
                    <FontAwesomeIcon icon={faPlus} className='text-white'/>
        </div>
            <img src={image} alt="" className='w-100  border rounded-3'/>
    </div>

    </div>





      </div>



      </div>  
</div>
    </>
  )
}

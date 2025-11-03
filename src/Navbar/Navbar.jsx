import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import "../Navbar/Navbar.css"


export default function Navbar() {
  return (
    <>
      



<nav className="navbar navbar-expand-lg fs-5 fw-bold py-3 fixed-top">
  <div className="container-fluid">
    <Link className="navbar-brand text-white ms-5 pe-5" to="/">START FRAMEWORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>

    <div className="collapse navbar-collapse " id="navbarNav">
      <ul className="navbar-nav ms-auto me-5 pe-5">
        <li className="nav-item">
          <NavLink className="nav-link text-white me-2" aria-current="page" to="/About">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white me-2" to="/Portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/Contact">CONTACT</NavLink>
        </li>
      
       
      </ul>
    </div>
  </div>
</nav>


    </>
  )
}

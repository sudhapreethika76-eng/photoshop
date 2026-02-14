import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import CountUp from "react-countup";

import image1 from '../assets/images/aimg.jpg';






function About()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'black'}}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
      Lenscraft
    </Link>

  

  

    <button
      className="navbar-toggler bg-white"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-1">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-1">
          <Link to="/products" className="nav-link text-white d-flex align-items-center">Portfolio</Link>
        </li>
        
       <li className="nav-item mx-1">
                 <Link to="/about" className="nav-link text-white d-flex align-items-center">About us</Link>
               </li>
        



<li className="nav-item mx-1">
                 <Link to="/contact" className="nav-link text-white d-flex align-items-center">Contact us</Link>
               </li>
      </ul>

      <li className="nav-item mx-2">
                  <Link
                    to="/Login"
                    className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                  >
                    Login
                  </Link>
                  </li>
    </div>
  </div>

  
</nav>


<br></br>



    
<h2 className="fw-bold">About Our Studio</h2>
    
      <div className="about-container">

        <div className="about-image-wrapper">
          <div className="about-image-circle">
            <img src={image1} alt="about" className="about-image" />
          </div>
        </div>

        
        <div className="about-content">
        

          <h4 className="about-title">
            Your Top Choice for <span>Photography Services</span>
          </h4>

          <p className="about-description">
            We capture your most valuable moments with creativity and passion.
            From weddings to portraits, we ensure every frame tells a story
            you will cherish forever.
          </p>

        
          <div className="about-stats">
            <div className="stat-box">
              <h3>6500+</h3>
              <p>Photos Delivered</p>
            </div>

            <div className="stat-box">
              <h3>60+</h3>
              <p>Events Covered</p>
            </div>

            <div className="stat-box">
              <h3>99%</h3>
              <p>Happy Clients</p>
            </div>
          </div>

          <p className="about-signature">LensCraft Studio</p>
          <p className="about-role">Creative Photography Team</p>
        </div>

      </div>
    





      

      {/* ===== TITLE ===== */}
      <div className="text-center mb-5">
        
        <p className="text-muted">
          Capturing emotions, stories, and memories through photography.
        </p>
      </div>

      <div className="row g-4">

        {/* ===== BOX 1 ===== */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <i className="bi bi-camera-fill fs-1 text-dark"></i>
            </div>
            <h4 className="fw-bold">Who We Are</h4>
            <p className="text-secondary">
              We are passionate photographers dedicated to transforming real-life
              moments into timeless memories filled with emotion and creativity.
            </p>
          </div>
        </div>

        {/* ===== BOX 2 ===== */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <i className="bi bi-lightbulb-fill fs-1 text-dark"></i>
            </div>
            <h4 className="fw-bold">Our Vision</h4>
            <p className="text-secondary">
              We believe every photograph should tell a story. Our focus is on
              creativity, natural expressions, and meaningful storytelling.
            </p>
          </div>
        </div>

        {/* ===== BOX 3 ===== */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <i className="bi bi-stars fs-1 text-dark"></i>
            </div>
            <h4 className="fw-bold">What We Do</h4>
            <p className="text-secondary">
              From weddings to portraits and events, we deliver professional
              photography with modern techniques and high-quality editing.
            </p>
          </div>
        </div>

      </div>

      

      

    
      
    
         
    <div className="container py-5">
      <h2 className="text-center mb-5">Our Services</h2>

      <div className="row text-center">

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-camera fs-1"></i>
          <h6 className="mt-2">Shooting</h6>
          <p>Professional photo & video shooting.</p>
        </div>

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-mic fs-1"></i>
          <h6 className="mt-2">Recording</h6>
          <p>High quality audio recording.</p>
        </div>

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-printer fs-1"></i>
          <h6 className="mt-2">Printing</h6>
          <p>Premium printing solutions.</p>
        </div>

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-film fs-1"></i>
          <h6 className="mt-2">Editing</h6>
          <p>Creative photo & video editing.</p>
        </div>

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-palette fs-1"></i>
          <h6 className="mt-2">Styling</h6>
          <p>Unique styling and presentation.</p>
        </div>

        <div className="col-6 col-md-4 mb-4">
          <i className="bi bi-building fs-1"></i>
          <h6 className="mt-2">Studio</h6>
          <p>Fully equipped studio setup.</p>
        </div>

      </div>
    </div>
  


  















    <footer className="footer">

      <div className="footer-container">

        
        <div className="footer-section">
          <h2 className="footer-logo">LensCraft</h2>
          <p>Capturing emotions, not just images.</p>
        </div>

        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
           <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
          <li><Link to="/Products" className="text-white-50 text-decoration-none">Portfolio</Link></li>
    <li><Link to="/About" className="text-white-50 text-decoration-none">About Us</Link></li>
    
    <li><Link to="/Contact" className="text-white-50 text-decoration-none">Contact</Link></li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li>Wedding Photography</li>
            <li>Pre-Wedding Shoots</li>
            <li>Baby Photography</li>
            <li>Event Coverage</li>
          </ul>
        </div>

      
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📞 +91 98765 43210</p>
          <p>📧 lenscraft@gmail.com</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 LensCraft Photography — All Rights Reserved
      </div>

    </footer>
 






    
   


 



  
      

        

    

</>
    );
}

export default About;








    


     
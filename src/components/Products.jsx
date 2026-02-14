import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';






import image1 from '../assets/images/wimg1.jpg';
import image2 from '../assets/images/wimg2.jpg';
import image3 from '../assets/images/wimg3.jpg';

import image4 from '../assets/images/primg1.avif';
import image5 from '../assets/images/primg2.avif';
import image6 from '../assets/images/primg3.jpg';


import image7 from '../assets/images/bimg1.jpg';
import image8 from '../assets/images/bimg2.jpg';
import image9 from '../assets/images/bimg3.avif';




import image10 from '../assets/images/eimg1.jpg';
import image11 from '../assets/images/eimg2.jpg';
import image12 from '../assets/images/eimg3.jpg';

import image13 from '../assets/images/pimg2.jpg';
import image14 from '../assets/images/pimg3.jpg';
import image15 from '../assets/images/pimg4.avif';

import image16 from '../assets/images/nimg1.avif';
import image17 from '../assets/images/nimg2.jpg';
import image18 from '../assets/images/nimg3.avif';
























function Products()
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



    





      <h2 className="title">Our Portfolio</h2>

        <p className="lead mb-4">
          Capturing memories, one click at a time. Explore our photography projects.
        </p>
      
      <h3 className="category">Weddings</h3>
      <div className="gallery">
        <img src={image1} className="photo" alt="" />
        <img src={image2} className="photo" alt="" />
        <img src={image3} className="photo" alt="" />
      </div>

    
      <h3 className="category">Pre-wedding Shoots</h3>
      <div className="gallery">
        <img src={image4} className="photo" alt="" />
        <img src={image5} className="photo" alt="" />
        <img src={image6} className="photo" alt="" />
      </div>

      
      <h3 className="category">Baby / Kids Photography</h3>
      <div className="gallery">
        <img src={image7} className="photo" alt="" />
        <img src={image8} className="photo" alt="" />
        <img src={image9} className="photo" alt="" />
      </div>

    
      <h3 className="category">Events & Parties</h3>
      <div className="gallery">
        <img src={image10} className="photo" alt="" />
        <img src={image11} className="photo" alt="" />
        <img src={image12} className="photo" alt="" />
      </div>

      
      <h3 className="category">Portrait Photography</h3>
      <div className="gallery">
        <img src={image13} className="photo" alt="" />
        <img src={image14} className="photo" alt="" />
        <img src={image15} className="photo" alt="" />
      </div>

    
      <h3 className="category">Nature / Travel</h3>
      <div className="gallery">
        <img src={image16} className="photo" alt="" />
        <img src={image17} className="photo" alt="" />
        <img src={image18} className="photo" alt="" />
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

export default Products;








    


     
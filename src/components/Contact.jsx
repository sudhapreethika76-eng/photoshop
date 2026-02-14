import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';








function Contact()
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



   
        

        
   
    <section className="contact-section">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="contact-title">Contact Us</h2>
          <p className="contact-subtitle">We would love to hear from you</p>
        </div>

        <div className="row">

          {/* Contact Form */}
          <div className="col-md-6 mb-4">
            <div className="contact-form">
              <h4 className="mb-4">Get In Touch</h4>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Subject"
              />

              <textarea
                className="form-control mb-4"
                rows="5"
                placeholder="Message"
              ></textarea>

              <button className="btn contact-btn w-100">Send Message</button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-md-6">
            <div className="contact-info">
              <h4 className="mb-4">Our Details</h4>

              <p><strong>📞 Phone:</strong> +91 98765 43210</p>
              <p><strong>📧 Email:</strong> info@yourshop.com</p>
              <p><strong>📍 Address:</strong> Chennai, Tamil Nadu, India</p>
              <p><strong>💬 WhatsApp:</strong> +91 98765 43210</p>

              {/* Map */}
              <div className="map mt-4">
                <iframe
                  title="map"
                  src="https://www.google.com/maps?q=Chennai&output=embed"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
 
 
<br></br>


  
      

        

    







    
          
            

      



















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
          <a
  href="https://wa.me/9360814468"
  target="_blank"
  rel="noopener noreferrer"
>
  Chat on WhatsApp
</a>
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

export default Contact;








    


     
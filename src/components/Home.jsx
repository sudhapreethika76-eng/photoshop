import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';




import image1 from '../assets/images/caimg3.avif';






function Home()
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



    <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div>
          <h5 className="display-4 fw-bold mb-2">Welcome to LensCraft Photography
        </h5>
          <p className="lead mb-2">
          
          We turn your special moments into timeless memories.
          Our photography is all about emotions, natural expressions,
          and storytelling through the lens.
        </p>
          
          
  </div>
      </section>

            
        <br></br>
<div className="hero">
        <div className="hero-content">
          <h1 className="main-title">Capture Your Beautiful Moments</h1>
          <p className="subtitle">
            Wedding | Pre-Wedding | Events | Portrait | Travel
          </p>

          <Link to="/Contact" className="book-button">Book Your Shoot</Link>
        </div>
      </div>

     


<br></br>






    <section className="process-section">
      <div className="process-container">

        <h3>Our Process</h3>
       

        <div className="process-steps">

          
          <div className="process-item">
            <div className="icon-circle">
              📅
              <span className="step-number">01</span>
            </div>
            <h4>Book a Session</h4>
            <p>Choose your date, event type, and photography package easily.</p>
          </div>

          <div className="process-line"></div>

        
          <div className="process-item">
            <div className="icon-circle">
              📍
              <span className="step-number">02</span>
            </div>
            <h4>We Arrive & Shoot</h4>
            <p>Our team reaches your location and captures every special moment.</p>
          </div>

          <div className="process-line"></div>

          
          <div className="process-item">
            <div className="icon-circle">
              🎞️
              <span className="step-number">03</span>
            </div>
            <h4>Editing & Enhancement</h4>
            <p>We carefully edit photos to create cinematic and timeless memories.</p>
          </div>

          <div className="process-line"></div>

          
          <div className="process-item">
            <div className="icon-circle">
              😊
              <span className="step-number">04</span>
            </div>
            <h4>Final Delivery</h4>
            <p>Receive beautifully edited photos via album & digital gallery.</p>
          </div>

        </div>

      </div>
    </section>
  


      



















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

export default Home;








    


     
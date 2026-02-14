import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';










function Login()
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



    
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ background: "#0b0f19" }}>
      <div className="p-4" style={{ background: "#1a1f2b", borderRadius: "8px", width: "300px", color: "#fff" }}>
        <h2 className="text-center mb-4">Login</h2>

        <form>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Email"
          />
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter Password"
          />
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  






    

      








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
            <li>Home</li>
            <li>Portfolio</li>
            <li>Services</li>
            <li>Contact</li>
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

export default Login;








    


     
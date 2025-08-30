import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assests/Images/logo3.png';
const Footer = () => {
  return (
    <footer className="py-4 mt-auto" role="contentinfo" aria-label="Footer" id="coustom-footer">
      <div className="container mt-4">
        <div className="row d-flex justify-content-between align-items-center">
          <div className="col-md-3 mb-3 mb-md-0">
            <img src={logo}></img>
            <p className="text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae risus nec dui venenatis dignissim. 
              <br></br><br></br>Connect with: <a href=''><i class="fa-brands fa-instagram"></i> </a><a href=''><i class="fa-brands fa-facebook-f"></i> </a> <a href=''><i class="fa-brands fa-youtube"></i> </a> <a href=''><i class="fa-brands fa-pinterest-p"></i> </a>
            </p>
            <br></br>
            <p>
            </p>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h5 className='text-white'>Courses</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 pt-4" role="navigation" aria-label="Footer navigation">
              <li>
                <NavLink to="/" className="text-white text-decoration-none" end>
                  Creative Writing
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-white text-decoration-none">
                  Digital Marketing
                </NavLink>
              </li>
              <li>
                <NavLink to="/courses" className="text-white text-decoration-none">
                  SEO Business
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                  Social Marketing
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                  Graphic Design
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                  Website Development
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h5 className='text-white'>Company</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 pt-4" role="navigation" aria-label="Footer navigation">
              <li>
                <NavLink to="/" className="text-white text-decoration-none" end>
                About us
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-white text-decoration-none">
                Knowledge Base
                </NavLink>
              </li>
              <li>
                <NavLink to="/courses" className="text-white text-decoration-none">
                Affiliate Program
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                Community
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                Market API
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-white text-decoration-none">
                Support Team
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-3 mb-md-0" id='contact-info'>
          <h5 className="text-white pb-4">Contact Info</h5>
          <div className="d-flex align-items-center mb-3 gap-4">
            <i className="fa-solid fa-mobile"></i>
            <div>
              <h5 className="text-white mb-1">Phone</h5>
              <p className="text-white mb-0">+962 777 518 487</p>
            </div>
          </div>

          <div className="d-flex align-items-center mb-3 gap-4">
            <i className="fa-solid fa-envelope"></i>
            <div>
              <h5 className="text-white mb-1">Email</h5>
              <p className="text-white mb-0">anasalmallah5@gmail.com</p>
            </div>
          </div>

          <div className="d-flex align-items-center mb-3 gap-4">
            <i class="fa-solid fa-map"></i>
            <div>
              <h5 className="text-white mb-1">Location</h5>
              <p className="text-white mb-0">Jordan</p>
            </div>
          </div>
        </div>
        </div>
        <hr>
        </hr>
        <div className="d-flex justify-content-between align-items-center mb-3 w-100 mt-4 pt-4" id="foot-d">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Edusion. All rights reserved.
          </p>          
          <div className="d-flex gap-3">
            <a href='' id=''>Terms & Conditions</a>
            <a href=''>Special</a>
            <a href=''>Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
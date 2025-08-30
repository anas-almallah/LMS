/** @format */

import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  return (
    <div>
      <section
        id="section-top"
        className="section-top d-flex align-items-center mb-5"
      >
        <div className="container text-center">
          <h1>Contact</h1>
          <div>
            <a href="">Home</a>
            <span> / Contact</span>
          </div>
        </div>
      </section>
      <div class="container-fuild text-center my-3">
        <div class="row g-1 p-5 cont-ic">
          <div class="col-lg-4 col-md-6 col-12 r-c-bor">
            <i class="fa-solid fa-map"></i>
            <br></br>
            <br></br>
            <h4>Our Location</h4>
            <br></br>
            <span>
              3481 Melrose Place, Beverly Hills<br></br> CA 90210
            </span>
          </div>

          <div class="col-lg-4 col-md-6 col-12 r-c-bor">
            <i class="fa-solid fa-mobile-screen-button"></i>
            <br></br>
            <br></br>
            <h4>Telephone</h4>
            <br></br>
            <span>(+1) 517 397 7100</span>
            <br></br>
            <span>(+1) 517 397 7100</span>
          </div>

          <div class="col-lg-4 col-md-6 col-12">
            <i class="fa-regular fa-envelope"></i>
            <br></br>
            <br></br>
            <h4>Send email</h4>
            <br></br>
            <span>Info@example.com</span>
            <br></br>
            <span>Admin@example.com</span>
          </div>
        </div>
        <br></br>
        <br></br>
      </div>
      <div className="container mb-5" id="form--cont">
        <div className="col-lg-10">
          <div className="p-4">
            <h1 className="mb-5 text-center">Send your message.</h1>
            <form>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input type="text" className="form-control" id="name" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input type="email" className="form-control" id="email" />
                </div>
              </div>
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input type="text" className="form-control" id="subject" />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="5"
                ></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="mt-3">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

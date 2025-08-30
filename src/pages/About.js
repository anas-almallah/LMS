/** @format */

import React from "react";
import girl from "../assests/Images/free-course-967x1024.png";
import per1 from "../assests/Images/per1.jpg";
import per2 from "../assests/Images/per2.jpg";
import per3 from "../assests/Images/per3.jpg";
import per4 from "../assests/Images/per4.jpg";
import faq from "../assests/Images/faq.png";
import im1 from "../assests/Images/1.png";
import im2 from "../assests/Images/3.png";
import im3 from "../assests/Images/4.png";
import im4 from "../assests/Images/2.png";
import im5 from "../assests/Images/5.png";
const About = () => {
  return (
    <div>
      <section
        id="section-top"
        className="section-top d-flex align-items-center mb-0"
      >
        <div className="container text-center">
          <h1>About Us</h1>
          <div>
            <a href="">Home</a>
            <span> / About Us</span>
          </div>
        </div>
      </section>
      <div class="container-fluid bg-white">
        <div class="row div-ab3">
          <div
            class="col-lg-4 col-md-6 col-12 div-ab bg-white border-right"
            id="div-ab"
          >
            <h3>Quality Education</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
              eiusmod tempor ut labore.
            </p>
            <a href="#">
              <span>Expl</span>ore Courses{" "}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div class="col-lg-4 col-md-6 col-12 div-ab bg-white" id="div-ab">
            <h3>Experienced Teachers</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
              eiusmod tempor ut labore.
            </p>
            <a href="#">
              <span>Expl</span>ore Courses{" "}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div class="col-lg-4 col-md-6 col-12 div-ab bg-white">
            <h3>Delicious Food</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
              eiusmod tempor ut labore.
            </p>
            <a href="#">
              <span>Expl</span>ore Courses{" "}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
      <section className="hero" role="banner">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="p-3 mb-4">
                <img src={girl} alt="" id="my-im" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3 mb-4" id="hom">
                <h1>
                  Learn new skills to go <span>ahead for your</span> career.
                </h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur notted adipisicing
                  elit sed do eiusmod tempor incididunt ut labore et simply.
                  From blogs to emails to ad copies, auto-generate catchy,
                  original, and high-converting copies in popular tones
                  languages.From blogs to emails to ad copies, auto-generate
                  catchy, original and high-converting copies.
                </p>
                <h6>
                  Auto-generate catchy original and high-converting copies in
                  popular tones languages. From blogs to emails to ad copies
                  auto-generate catchy
                </h6>
                <a
                  href="contact"
                  className="btn-custom"
                  aria-label="Contact me"
                >
                  Contact{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
        <br />
        <br />
      </section>

      <div className="container">
        <div class="Topics-1">
          <span>Why Choose Edusion</span>
          <span className="line-span"></span>
          <h2 id="Topics-heading">
            Find the <span>Best Features</span> of Edusion
          </h2>
        </div>
        <section id="testimonials" aria-labelledby="testimonials-heading">
          <div className="container">
            <br />
            <br />
            <div className="row g-r">
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-solid fa-book-open"></i>
                    <strong>Learn More Anywhere</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-regular fa-heart"></i>
                    <strong>Expert Instructor</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-regular fa-user"></i>
                    <strong>Team Management</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-regular fa-eye"></i>
                    <strong>Course Planing</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-regular fa-lightbulb"></i>
                    <strong>Teacher Monitoring</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-5 mb-4 d-flex">
                  <div id="face-name-1">
                    <i class="fa-solid fa-envelope"></i>
                    <strong>24/7 Strong Support</strong>
                  </div>
                  <br />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                    do eiusmod tempor ut labore.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
        </section>
        <div class="fun mt-5">
          <span>Some Fun Fact</span>
          <span className="line-span"></span>
          <h2 id="Topics-heading">
            Our Great <span>Achievement</span>
          </h2>
        </div>
        <section
          id="fun-1"
          aria-labelledby="services-heading"
          class="container-fluid my-5"
        >
          <div class="row g-4 h2-bl">
            <div class="col-md-6 col-lg-3">
              <div class="d-flex align-items-center border shadow-sm p-3 h-100">
                <i class="fa-regular fa-face-smile fa-2x text-primary me-3"></i>
                <div>
                  <h2>854</h2>
                  <p>Enrolled Students</p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="d-flex align-items-center border shadow-sm p-3 h-100">
                <i class="fa-regular fa-file fa-2x text-success me-3"></i>
                <div>
                  <h2>521</h2>
                  <p>Academic Programs</p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="d-flex align-items-center border shadow-sm p-3 h-100">
                <i class="fa-solid fa-headset fa-2x text-warning me-3"></i>
                <div>
                  <h2>163</h2>
                  <p>Winning Award</p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="d-flex align-items-center border shadow-sm p-3 h-100">
                <i class="fa-regular fa-user fa-2x text-danger me-3"></i>
                <div>
                  <h2>93</h2>
                  <p>Certified Students</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div id="section-bottom">
        <div class="container">
          <div class="Topics-2 mt-5 pt-4">
            <span>Team Member</span>
            <span class="line-span"></span>
            <h2 id="Topics-heading">
              Our Expert <span>Instructors</span>
            </h2>
          </div>

          <div class="row mt-4 mb-4 pb-4 use">
            <div class="col-md-3 mb-4">
              <div class="card rounded-0 instructor-card shadow-sm">
                <img
                  src={per1}
                  class="card-img-top rounded-0"
                  alt="Daniel"
                ></img>
                <div class="card-body text-center">
                  <h5 class="card-title">Daniel Miller</h5>
                  <center>
                    <div className="line-with-circle">
                      <div className="line"></div>
                      <div className="circle"></div>
                      <div className="line"></div>
                    </div>
                  </center>
                  <p class="text-muted">Logo Expert</p>
                  <div class="d-flex justify-content-center gap-3 small">
                    <a href="">
                      <i class="fa-regular fa-file"> </i>3 Courses
                    </a>
                    <a href="">
                      <i class="fa-regular fa-user"> </i>3 Students
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-3 mb-4">
              <div class="card rounded-0 instructor-card shadow-sm">
                <img
                  src={per2}
                  class="card-img-top rounded-0"
                  alt="Daniel"
                ></img>
                <div class="card-body text-center">
                  <h5 class="card-title">Masum Billah</h5>
                  <center>
                    <div className="line-with-circle">
                      <div className="line"></div>
                      <div className="circle"></div>
                      <div className="line"></div>
                    </div>
                  </center>
                  <p class="text-muted">Developer</p>
                  <div class="d-flex justify-content-center gap-3 small">
                    <a href="">
                      <i class="fa-regular fa-file"> </i> 6 Courses
                    </a>
                    <a href="">
                      <i class="fa-regular fa-user"> </i> 5 Students
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-3 mb-4">
              <div class="card rounded-0 instructor-card shadow-sm">
                <img
                  src={per3}
                  class="card-img-top rounded-0"
                  alt="Daniel"
                ></img>
                <div class="card-body text-center">
                  <h5 class="card-title">Kenneth Renteria</h5>
                  <center>
                    <div className="line-with-circle">
                      <div className="line"></div>
                      <div className="circle"></div>
                      <div className="line"></div>
                    </div>
                  </center>
                  <p class="text-muted">Marketer</p>
                  <div class="d-flex justify-content-center gap-3 small">
                    <a href="">
                      <i class="fa-regular fa-file"></i> 0 Courses
                    </a>
                    <a href="">
                      <i class="fa-regular fa-user"></i> 0 Students
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-3 mb-4">
              <div class="card rounded-0 instructor-card shadow-sm">
                <img
                  src={per4}
                  class="card-img-top rounded-0"
                  alt="Daniel"
                ></img>
                <div class="card-body text-center">
                  <h5 class="card-title">Richard Hood</h5>
                  <center>
                    <div className="line-with-circle">
                      <div className="line"></div>
                      <div className="circle"></div>
                      <div className="line"></div>
                    </div>
                  </center>
                  <p class="text-muted">UI UX Designer</p>
                  <div class="d-flex justify-content-center gap-3 small">
                    <a href="">
                      <i class="fa-regular fa-file"></i> 2 Courses
                    </a>
                    <a href="">
                      <i class="fa-regular fa-user"></i> 0 Students
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="hero" role="banner">
        <div className="container">
          <div class="Topics-1 mt-5 pt-5">
            <span>Why Choose Edusion</span>
            <span className="line-span"></span>
            <h2 id="Topics-heading">
              Find the <span>Best Features</span> of Edusion
            </h2>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-4 mt-5" id="hom">
                <div class="accordion mb-3 rounded-0">
                  <div class="accordion-item rounded-0 p-2">
                    <h2 class="accordion-header" id="headingOne">
                      <button
                        class="accordion-button"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        What does it take excellent author?
                      </button>
                    </h2>
                    <div
                      id="collapseOne"
                      class="accordion-collapse collapse show"
                      aria-labelledby="headingOne"
                    >
                      <div class="accordion-body">
                        Great value and so easy to use and saves me so much
                        time! I was shocked by how much time and brain energy it
                        saved me. Simple & easy gotta love that. Great value and
                        so easy to use.
                      </div>
                    </div>
                  </div>
                </div>

                <div class="accordion mb-3 rounded-0">
                  <div class="accordion-item rounded-0 p-2">
                    <h2 class="accordion-header" id="headingThree">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseThree"
                        aria-expanded="false"
                        aria-controls="collapseThree"
                      >
                        What does it take become an author?
                      </button>
                    </h2>
                    <div
                      id="collapseThree"
                      class="accordion-collapse collapse"
                      aria-labelledby="headingThree"
                    >
                      <div class="accordion-body">
                        Great value and so easy to use and saves me so much
                        time! I was shocked by how much time and brain energy it
                        saved me. Simple & easy gotta love that. Great value and
                        so easy to use.
                      </div>
                    </div>
                  </div>
                </div>

                <div class="accordion mb-3 rounded-0">
                  <div class="accordion-item rounded-0 p-2">
                    <h2 class="accordion-header" id="headingFour">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFour"
                        aria-expanded="false"
                        aria-controls="collapseFour"
                      >
                        How does it create content?
                      </button>
                    </h2>
                    <div
                      id="collapseFour"
                      class="accordion-collapse collapse"
                      aria-labelledby="headingFour"
                    >
                      <div class="accordion-body">
                        Great value and so easy to use and saves me so much
                        time! I was shocked by how much time and brain energy it
                        saved me. Simple & easy gotta love that. Great value and
                        so easy to use.
                      </div>
                    </div>
                  </div>
                </div>

                <div class="accordion mb-3 rounded-0">
                  <div class="accordion-item rounded-0 p-2">
                    <h2 class="accordion-header" id="headingFive">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFive"
                        aria-expanded="false"
                        aria-controls="collapseFive"
                      >
                        How does it create content?
                      </button>
                    </h2>
                    <div
                      id="collapseFive"
                      class="accordion-collapse collapse"
                      aria-labelledby="headingFive"
                    >
                      <div class="accordion-body">
                        Great value and so easy to use and saves me so much
                        time! I was shocked by how much time and brain energy it
                        saved me. Simple & easy gotta love that. Great value and
                        so easy to use.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="accordion mb-3 rounded-0">
                <div class="accordion-item rounded-0 p-2">
                  <h2 class="accordion-header" id="headingThree">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      What does it take become an author?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    class="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                  >
                    <div class="accordion-body">
                      Great value and so easy to use and saves me so much time!
                      I was shocked by how much time and brain energy it saved
                      me. Simple & easy gotta love that. Great value and so easy
                      to use.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <img src={faq} alt="" id="my-im-1" />
            </div>
          </div>
          <h4 className="trusted mt-5">Trusted Company Arround The World!</h4>
          <div class="row g-3 pt-5 justify-content-center mt-3 mb-3">
            <div class="col-md-2 col-4 ">
              <div class="d-flex align-items-center justify-content-center">
                <img src={im1} class="img-fluid custom-img" alt="img" />
              </div>
            </div>
            <div class="col-md-2 col-4">
              <div class="d-flex align-items-center justify-content-center">
                <img src={im2} class="img-fluid custom-img" alt="img" />
              </div>
            </div>
            <div class="col-md-2 col-4">
              <div class="d-flex align-items-center justify-content-center">
                <img src={im3} class="img-fluid custom-img" alt="img" />
              </div>
            </div>
            <div class="col-md-2 col-4">
              <div class="d-flex align-items-center justify-content-center">
                <img src={im4} class="img-fluid custom-img" alt="img" />
              </div>
            </div>
            <div class="col-md-2 col-4">
              <div class="d-flex align-items-center justify-content-center">
                <img src={im5} class="img-fluid custom-img" alt="img" />
              </div>
            </div>
          </div>
        </div>
        <br />
        <br />
      </section>
    </div>
  );
};

export default About;

/** @format */
import React, { useState, useMemo } from "react";
import ct1 from "../assests/Images/ct5.png";
import ct2 from "../assests/Images/ct1.jpg";
import ct3 from "../assests/Images/ct3.jpg";
import ct4 from "../assests/Images/ct4.jpg";
import ct5 from "../assests/Images//ct6.png";
import ct6 from "../assests/Images/ct6.png";
import girl from "../assests/Images/free-course-967x1024.png";
import pix1 from "../assests/Images/pexels-caio-56759.jpg";
import pix2 from "../assests/Images/1.jpg";
import pix3 from "../assests/Images/2.jpg";
import pix4 from "../assests/Images/3.jpg";
import pix5 from "../assests/Images/4.jpg";
import pix6 from "../assests/Images/5.jpg";
import pix7 from "../assests/Images/6.jpg";
import im1 from "../assests/Images/1.png";
import im2 from "../assests/Images/3.png";
import im3 from "../assests/Images/4.png";
import im4 from "../assests/Images/2.png";
import im5 from "../assests/Images/5.png";
import abo from "../assests/Images/about5.png";
import Button from "../components/Button";

const Home = () => {
  return (
    <div>
      <div className="container mt-5" id="back-grou">
        <header className="text-center py-5" id="hero">
          <h1 className="text-3xl font-bold mb-2">
            Get smart <span className="text-blue-600">opportunity</span> for
            your best future
          </h1>
          <p className="text-gray-600 mb-4">
            It is a long established fact that reader will be distracted
            readable content of a page when.
          </p>
          <div className="search-wrap">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search Your Course Here"
                aria-label="Search"
              />
              <button className="search-btn">
                <span>Search</span>
                <i class="fa-regular fa-paper-plane"></i>
              </button>
            </div>
          </div>
          <br></br>
          <div class="Popular_link">
            <p className="text-gray-600 mb-4">
              Popular Topic: <a href="">Business</a>,{" "}
              <a href="">Data Science</a>, <a href="">Digital Program</a>,{" "}
              <a href="">Finance</a>
            </p>
          </div>
        </header>
        <br></br>
      </div>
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
      <div className="container">
        <div class="Topics">
          <span>Start Learning</span>
          <span className="line-span"></span>
          <h2 id="Topics-heading">
            Popular <span>Topics To Learn</span> From Today.
          </h2>
        </div>
        <section
          id="Topics"
          aria-labelledby="services-heading"
          class="container my-5"
        >
          <div class="row g-4">
            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct1} alt="Topic 1"></img>
                <div>
                  <h2>Business</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct2} alt="Topic 1"></img>
                <div>
                  <h2>Data Science</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct3} alt="Topic 1"></img>
                <div>
                  <h2>Gigital Program</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct4} alt="Topic 1"></img>
                <div>
                  <h2>Finance</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct5} alt="Topic 1"></img>
                <div>
                  <h2>Modern</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>
            <div class="col-md-6 col-lg-4">
              <div class="d-flex border shadow-sm p-3 h-100">
                <img src={ct1} alt="Topic 1"></img>
                <div>
                  <h2>UI/UX Design</h2>
                  <span>1 Course</span>
                </div>
              </div>
            </div>
          </div>
        </section>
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
                <br></br>
                <Button
                  label="Explore More"
                  to="/Contact"
                  id="Contact"
                  className="btn-nav-gr"
                />
              </div>
            </div>
          </div>
        </div>
        <br />
        <br />
      </section>
      <div className="container">
        <div class="Topics-5">
          <span>Popular Courses</span>
          <span className="line-span"></span>
          <h2 id="Topics-heading">
            Choose Our <span>Top Courses</span>
          </h2>
        </div>
        <div className="container my-5" id="cor">
          <div className="row g-3 mt-1">
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix3}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      Business
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      Financial Security Thinking and Principles Theory
                    </a>
                  </div>
                  <span class="price">Free</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>4 hours
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>4.5
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix4}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      Finance
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      Professional Ceramic Moulding for Beginners
                    </a>
                  </div>
                  <span class="price">$250</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>30 hours 20
                    minutes
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>4.5
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix5}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      UI/UX
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      Basic Fundamentals of Interior & Graphics Design
                    </a>
                  </div>
                  <span class="price">Free</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>7 hours 20 minutes
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>5.00
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix6}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      Finance
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      WordPress for Beginners – Master WordPress
                    </a>
                  </div>
                  <span class="price">$150</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>4 hours 20 minutes
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>4.5
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix3}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      Business
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      Financial Security Thinking and Principles Theory
                    </a>
                  </div>
                  <span class="price">Free</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>4 hours
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>4.5
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="card rounded-0 h-100 shadow-sm p-3">
                <div className="d-flex">
                  <img
                    src={pix4}
                    alt="Course 1"
                    className="img-fluid rounded-0"
                  />
                  <div className="m-3">
                    <a href="#" className="title d-block">
                      Finance
                    </a>
                    <br></br>
                    <a href="#" className="fw-semibold">
                      Professional Ceramic Moulding for Beginners
                    </a>
                  </div>
                  <span class="price">$250</span>
                </div>
                <div
                  className="mt-4 d-flex flex-wrap gap-3 text-muted small"
                  id="ico"
                >
                  <span>
                    <i className="fa-regular fa-file-video me-1"></i>6 Lessons
                  </span>
                  <span>
                    <i className="fa-solid fa-clock me-1"></i>30 hours 20
                    minutes
                  </span>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>4.5
                  </span>
                  <span>
                    <i className="fa-solid fa-signal me-1"></i>All Levels
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Button
          label="View All Course"
          to="/Courses"
          id="Courses"
          className="btn-nav-gr"
        />
      </div>
      <div className="container mt-5">
        <div class="fun">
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
      <div id="vid-con">
        <iframe
          src="https://www.youtube.com/embed/0KYxN1kJSb0"
          allowfullscreen
        ></iframe>
      </div>

      <div className="container mb-5">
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
      <br></br>
      <section className="abo" role="banner">
        <div className="container">
          <div className="row ">
            <div className="col-md-6">
              <div className="p-3 mb-4 mt-5 mb-5 pt-5">
                <div id="hom-5">
                  <h5>Best Online Learning Platform</h5>
                  <h1>
                    One Platfrom & Many <span>Courses</span> For You.
                  </h1>
                  <p>
                    From blogs to emails to ad copies, auto-generate catchy,
                    original, and high-converting copies in popular tones
                    languages.
                  </p>
                </div>
                <div className="i-span">
                  <i class="fa-solid fa-check"></i>{" "}
                  <span> 9/10 Average Satisfaction Rate</span>
                </div>
                <div className="i-span">
                  <i class="fa-solid fa-check"></i>{" "}
                  <span> 96% Completitation Rate</span>
                </div>
                <div className="i-span">
                  <i class="fa-solid fa-check"></i>{" "}
                  <span> Friendly Environment & Expert Teacher</span>
                </div>
                <div className="axas mt-2">
                  <br></br>
                  <a href="#">
                    <span>Expl</span>ore Our Courses{" "}
                    <i class="fa-solid fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3 mb-4">
                <img src={abo} alt="" id="my-im" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <div class="asduon">
          <span>Popular Courses</span>
          <span className="line-span"></span>
          <h2 id="Topics-heading">
            Choose Our <span>Top Courses.</span>
          </h2>
        </div>
        <section
          id="Topics"
          aria-labelledby="services-heading"
          class="container-fluid my-5"
        >
          <div class="row g-4">
            <div class="col-md-6 col-lg-4">
              <div class="border rounded-5 shadow-sm p-5 h-100">
                <div class="final">
                  <h4>Free</h4>
                  <h3>$0</h3>
                  <span id="month">/Month</span>
                  <p>Upgrade as you need</p>
                  <hr></hr>
                  <ul>
                    <li>
                      <i className="fa-solid fa-calendar"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-file"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-lightbulb"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-star"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-chart-line"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-flag"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                  </ul>
                  <br></br>

                  <Button
                    label="Start Now"
                    to="/Home"
                    id="Courses"
                    className="btn-bod-gr"
                  />
                </div>
              </div>
            </div>
            <div class="col-md-6 col-lg-4">
              <div class="border rounded-5 shadow-sm p-5 h-100">
                <div class="final">
                  <h4>Free</h4>
                  <h3>$0</h3>
                  <span id="month">/Month</span>
                  <p>Upgrade as you need</p>
                  <hr></hr>
                  <ul>
                    <li>
                      <i className="fa-solid fa-calendar"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-file"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-lightbulb"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-star"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-chart-line"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-flag"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                  </ul>
                  <br></br>

                  <Button
                    label="Start Now"
                    to="/Home"
                    id="Courses"
                    className="btn-bod-gr"
                  />
                </div>
              </div>
            </div>
            <div class="col-md-6 col-lg-4">
              <div class="border rounded-5 shadow-sm p-5 h-100">
                <div class="final">
                  <h4>Free</h4>
                  <h3>$0</h3>
                  <span id="month">/Month</span>
                  <p>Upgrade as you need</p>
                  <hr></hr>
                  <ul>
                    <li>
                      <i className="fa-solid fa-calendar"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-file"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-lightbulb"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-star"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-chart-line"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-flag"></i>
                      <span id="month">Learn at your own pace</span>
                    </li>
                  </ul>
                  <br></br>
                  <Button
                    label="Start Now"
                    to="/Home"
                    id="Courses"
                    className="btn-bod-gr"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="container mt-5" id="back-grou-1">
        <h1 className="text-3xl text-center font-bold mb-2">
          Subscripbe to our newsletter,<br></br> We don't make any spam.
        </h1>
        <p className="text-gray-600 mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elitsed eiusmod
          tempor enim minim
        </p>
        <div className="search-wrap-1">
          <div className="search-box-1">
            <input
              type="text"
              className="search-input"
              placeholder="Enter Your Email Address"
              aria-label="Search"
            />
            <button className="search-btn-1">
              <i class="fa-regular fa-paper-plane"></i>
            </button>
          </div>
        </div>
        <br></br>
        <br></br>
      </div>
      <section className="abo-1 mt-5 pb-5" role="banner">
        <div className="container pt-5">
          <div class="asduon-1">
            <span>News</span>
            <span className="line-span"></span>
            <h2 id="Topics-heading">
              Our Latest <span>Blogs</span>
            </h2>
          </div>
          <div className="container-fluid mt-5">
            <div className="row g-4 mt-2">
              <div className="col-lg-4 col-md-6">
                <div className="card rounded-0 h-100 border-0 shadow-sm rounded-top-2">
                  <img
                    src={pix1}
                    className="card-img-top rounded-top-2"
                    style={{
                      objectFit: "cover",
                      height: "300px",
                      borderTopLeftRadius: 0,
                      borderTopRightRadius: 0,
                    }}
                    alt="Course"
                  />
                  <div className="card-body p-4">
                    <div className="d-flex mb-2">
                      <span className="me-2 gra">Jun 01, 2024 |</span>
                      <span className="gr-bo-1">Technology</span>
                    </div>
                    <h5 className="card-title-1">
                      Professional Mobile Painting and Sculpting
                    </h5>
                    <div className="mt-5 mb-4">
                      <a href="#" className="text-decoration-none">
                        <span>Expl</span>ore Our Courses{" "}
                        <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="card rounded-0 rounded-top-2 h-100 border-0 shadow-sm">
                  <img
                    src={pix2}
                    className="card-img-top rounded-top-2"
                    style={{
                      objectFit: "cover",
                      height: "300px",
                      borderTopLeftRadius: 0,
                      borderTopRightRadius: 0,
                    }}
                    alt="Course"
                  />
                  <div className="card-body p-4">
                    <div className="d-flex mb-2">
                      <span className="me-2 gra">Jun 01, 2024 |</span>
                      <span className="gr-bo-1">Technology</span>
                    </div>
                    <h5 className="card-title-1">
                      {" "}
                      Professional Mobile Painting and Sculpting
                    </h5>
                    <div className="mt-5 mb-4">
                      <a href="#" className="text-decoration-none">
                        <span>Expl</span>ore Our Courses{" "}
                        <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 d-flex flex-column gap-4 a-15">
                <div className="card rounded-0 border-0 shadow-sm p-4 ">
                  <div className="d-flex mb-2">
                    <span className="me-2 gra">Jun 01, 2024 |</span>
                    <span className="gr-bo-1">Design</span>
                  </div>
                  <h5 className="card-title-1">
                    {" "}
                    Professional Mobile Painting and Sculpting
                  </h5>
                  <div className="mt-4 mb-4">
                    <a href="#" className="text-decoration-none">
                      <span>Expl</span>ore Our Courses{" "}
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>

                <div className="card rounded-0 border-0 shadow-sm p-4">
                  <div className="d-flex mb-2">
                    <span className="me-2 gra">Jun 01, 2024 |</span>
                    <span className="gr-bo-1">Art</span>
                  </div>
                  <h5 className="card-title-1">
                    {" "}
                    Professional Mobile Painting and Sculpting
                  </h5>
                  <div className="mt-4 mb-3">
                    <a href="#" className="text-decoration-none">
                      <span>Expl</span>ore Our Courses{" "}
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

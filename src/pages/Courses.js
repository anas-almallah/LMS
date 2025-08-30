/** @format */

import React, { useState } from "react";
import pix1 from "../assests/Images/1.jpg";
import pix2 from "../assests/Images/6.jpg";
import pix3 from "../assests/Images/3.jpg";
import pix4 from "../assests/Images/5.jpg";
import pix5 from "../assests/Images/10.jpg";
import pix6 from "../assests/Images/11.jpg";
import pix7 from "../assests/Images/4.jpg";
import pix8 from "../assests/Images/13.jpg";
import pix9 from "../assests/Images/12.jpg";

const Courses = () => {
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 3;
  const courses = [
    {
      id: 1,
      title: "Modern Physics",
      subtitle: "Basic Fundamentals of Interior & Graphics Design",
      lessons: 6,
      duration: "30 hours 20 minutes",
      rating: 4.5,
      level: "All Levels",
      price: 250,
      img: pix1,
    },
    {
      id: 2,
      title: "UI/UX Design",
      subtitle: "Basic Fundamentals of Interior & Graphics Design",
      lessons: 10,
      duration: "15 hours",
      rating: 4.7,
      level: "Intermediate",
      price: 180,
      img: pix2,
    },
    {
      id: 3,
      title: "Business",
      subtitle: "Financial Security Thinking and Principles Theory",
      lessons: 12,
      duration: "40 hours",
      rating: 4.8,
      level: "Advanced",
      price: 300,
      img: pix3,
    },
    {
      id: 4,
      title: "Digital Program",
      subtitle: "Increasing Engagement with Instagram & Facebook",
      lessons: 8,
      duration: "20 hours",
      rating: 4.6,
      level: "Beginner",
      price: 200,
      img: pix4,
    },
    {
      id: 5,
      title: "Marketing",
      subtitle: "Digital Marketing from Scratch",
      lessons: 8,
      duration: "20 hours",
      rating: 4.6,
      level: "Beginner",
      price: 200,
      img: pix5,
    },
    {
      id: 6,
      title: "Finance",
      subtitle: "Professional Ceramic Moulding for Beginners",
      lessons: 8,
      duration: "20 hours",
      rating: 4.6,
      level: "Beginner",
      price: 200,
      img: pix6,
    },
    {
      id: 1,
      title: "Modern Physics",
      subtitle: "Basic Fundamentals of Interior & Graphics Design",
      lessons: 6,
      duration: "30 hours 20 minutes",
      rating: 4.5,
      level: "All Levels",
      price: 250,
      img: pix7,
    },
    {
      id: 4,
      title: "Digital Program",
      subtitle: "Increasing Engagement with Instagram & Facebook",
      lessons: 8,
      duration: "20 hours",
      rating: 4.6,
      level: "Beginner",
      price: 200,
      img: pix8,
    },
    {
      id: 3,
      title: "Business",
      subtitle: "Financial Security Thinking and Principles Theory",
      lessons: 12,
      duration: "40 hours",
      rating: 4.8,
      level: "Advanced",
      price: 300,
      img: pix9,
    },
  ];

  const sortedCourses = [...courses].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.title.localeCompare(b.title);
    } else {
      return b.title.localeCompare(a.title);
    }
  });

  return (
    <>
      <section
        id="section-top"
        className="section-top d-flex align-items-center mb-5"
      >
        <div className="container text-center">
          <h1>Courses</h1>
          <div>
            <a href="">Home</a>
            <span> / Courses</span>
          </div>
        </div>
      </section>
      <div className="container mb-5">
        <div className="row g-4">
          <div className="d-flex justify-content-end">
            <select
              className="form-select w-auto d-inline-block"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="asc">Course Title (a-z)</option>
              <option value="desc">Course Title (z-a)</option>
            </select>
          </div>
          {sortedCourses.map((course) => (
            <div key={course.id} className="col-lg-4 col-md-6 col-12 mb-4">
              <div className="card rounded-top rounded-bottom-0 h-100 shadow-sm">
                <img
                  src={course.img}
                  alt={course.title}
                  className="card-img-top img-fluid"
                  style={{ height: "300px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  <div className="m-2">
                    <a href="#" className="title" id="cou-tit">
                      {course.title}
                    </a>
                    <br></br>
                    <br></br>
                    <a href="#" className="fw-semibold" id="cou-dis">
                      {course.subtitle}
                    </a>
                  </div>

                  <div className="mb-3">
                    <span className="price fw-bold fs-5">${course.price}</span>
                  </div>

                  <div
                    className="mt-auto d-flex flex-wrap gap-3 text-muted small m-2"
                    id="ico"
                  >
                    <span>
                      <i className="fa-regular fa-file-video me-1"></i>
                      {course.lessons} Lessons
                    </span>
                    <span>
                      <i className="fa-solid fa-clock me-1"></i>
                      {course.duration}
                    </span>
                    <span>
                      <i className="fa-solid fa-star text-warning me-1"></i>
                      {course.rating}
                    </span>
                    <span>
                      <i className="fa-solid fa-signal me-1"></i>
                      {course.level}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="d-flex justify-content-end">
            <select
              className="form-select d-inline-block"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="asc">Course Title (a-z)</option>
              <option value="desc">Course Title (z-a)</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

export default Courses;

/** @format */

import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assests/Images/logo.png";
import Button from "./Button";
const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light bg-white custom-navbar"
      id="coustom-header"
    >
      <div className="container-fluid px-5 d-flex align-items-center justify-content-between">
        <NavLink className="navbar-brand" to="/">
          <img src={logo} alt="Logo" id="logo-n" />
        </NavLink>
        <ul className="navbar-nav mx-auto d-flex align-items-center">
          <li className="nav-item mx-2">
            <NavLink className="nav-link" to="/" end>
              Home
            </NavLink>
          </li>
          <li className="nav-item mx-2">
            <NavLink className="nav-link" to="/about">
              About Us
            </NavLink>
          </li>
          <li className="nav-item mx-2">
            <NavLink className="nav-link" to="/courses">
              Courses
            </NavLink>
          </li>
          <li className="nav-item mx-2">
            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>
          </li>
        </ul>
        <div className="d-flex g-4 align-items-center">
          <Button
            label="Contact"
            to="/about"
            id="Contact"
            className="btn-nav-gr"
          />
          <Button
            label="Account"
            to="/about"
            id="Account"
            className="btn-nav-wh"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

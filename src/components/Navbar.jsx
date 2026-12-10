import React from "react";
import { useState } from "react";
import "./Navbar.css"
import ProfilePic from "../assets/mrudul.webp"

const Navbar = () => {
    return (
        <nav className="navbar">
            {/* nav logo */}
            <div className="navbar-logo">
                <img src={ProfilePic} alt="profile pic" />
                <a href="#home">
                    <h2>Mrudul Profile</h2>
                </a>
            </div>

            {/* navigation */}
            <ul className="navigation-link">
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#project">Project</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;
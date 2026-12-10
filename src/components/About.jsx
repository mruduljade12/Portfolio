import React from "react";
import "./About.css"
import { ImInstagram } from "react-icons/im";
import { LuLinkedin } from "react-icons/lu";
import { FaFacebook } from "react-icons/fa";
import Resume from "../assets/resume.pdf"

const About = () => {
    return (
        <div className="about">
            <h2>About Me</h2>
            <p>
                I'm Mrudul Jade, an aspiring Java Full Stack Developer passionate about building innovative applications and turning ideas into reality. I enjoy working with Java, Spring Boot, React, JavaScript, and databases to develop practical and user-friendly solutions. I believe in continuous learning, exploring new technologies, and improving my problem-solving skills through hands-on projects. I'm always excited to take on new challenges, collaborate with others, and grow as a software developer.
            </p>
            <div className="social-media-link">

                <span className="insta-link">
                    <a href="https://www.instagram.com/mrudul5504/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram">
                        <ImInstagram />
                    </a>
                </span>

                <span className="linkedin-link">
                    <a href="https://www.linkedin.com/in/mrudul-jade-93a6a3322/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn">
                        <LuLinkedin />
                    </a>
                </span>

                <span className="facebook-link">
                    <a href="https://www.facebook.com/profile.php?id=61596641542950"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook">
                        <FaFacebook />
                    </a>
                </span>

            </div>

            <div className="resume-btn">
                <a href={Resume} download="mrudul_jade_resume.pdf"><button>Get Resume</button></a>
            </div>
        </div>
    );
}

export default About;
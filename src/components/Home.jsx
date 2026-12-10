import React from "react";
import "./Home.css"
import ProfilePic from "../assets/mrudul.webp"

const Home = () => {
    return (
        <div className="home">
            <div className="left">
                <img src={ProfilePic} alt="developer profile image" />
                <h2>Mrudul Jade</h2>
                <h3>Java Full Stack Developer</h3>
            </div>
            <div className="intro">
                <span>HELLO, I'M MRUDUL 👋</span>
                <h1>
                    Turning Ideas Into
                    <span> Digital Experiences.</span>
                </h1>
                <p>
                    I'm a passionate Java Full Stack Developer who enjoys
                    building creative, practical, and user-friendly applications.
                    I love exploring new technologies, solving problems, and
                    transforming ideas into real-world solutions.
                </p>

                <div className="intro-buttons">
                    <a href="#project">Explore My Work</a>
                    <a href="#contact">Let's Connect</a>
                </div>
            </div>
        </div>
    );
}

export default Home;
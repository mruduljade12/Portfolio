import React from "react";
import "./Project.css";
import GStoreLogo from "../assets/g_store_logo.webp";

const Project = () => {
    return (
        <div className="projects">
            <h3>Completed Projects</h3>
            <div className="project-section">
                <div className="title">
                    <h4>G Store (User App)</h4>
                    <img src={GStoreLogo} alt="g-store logo" />
                </div>
                <div className="details">
                    <h4>Project Content</h4>
                    <p>1.Login Page</p>
                    <p>2.Home Page</p>
                    <p>3.Cart Page</p>
                    <p>4.Search Page</p>
                    <p>5.History Page</p>
                    <p>6.Profile Page</p>
                </div>
                <div className="technology">
                    <h4>Tech Use</h4>
                    <p>1.Android Studio</p>
                    <p>2.Java</p>
                    <p>3.Firebase</p>
                </div>
                <div className="go-to-link">
                    <a href="https://github.com/mruduljade12/G-Store-Client-App.git"
                        target="_blank"
                        rel="noopener noreferrer"><button>View</button></a>
                </div>
            </div>

            <div className="project-section">
                <div className="title">
                    <h4>G Store (Admin App)</h4>
                    <img src={GStoreLogo} alt="g-store logo" />
                </div>
                <div className="details">
                    <h4>Project Content</h4>
                    <p>1.Admin Login Page</p>
                    <p>2.Sales Data Display Page</p>
                    <p>3.Product List Page</p>
                    <p>4.Add Product Page</p>
                </div>
                <div className="technology">
                    <h4>Tech Use</h4>
                    <p>1.Android Studio</p>
                    <p>2.Java</p>
                    <p>3.Firebase</p>
                </div>
                <div className="go-to-link">
                    <a href="https://github.com/mruduljade12/G-Store-Admin-Application.git"
                        target="_blank"
                        rel="noopener noreferrer"><button>View</button></a>
                </div>
            </div>
        </div>
    );
}

export default Project;
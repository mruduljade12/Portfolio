import React from "react";
import "./Contact.css";

import { PiPhone } from "react-icons/pi";
import { MdEmail } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { GrGithub } from "react-icons/gr";

const Contact = () => {

    return (

        <div className="contact">

            <h3>Get In Touch.</h3>
            <h2>Contact</h2>

            <div className="contact-details">

                <div className="contacts">

                    <div className="phone">
                        <span><PiPhone /></span>
                        <p>+91 9730804518</p>
                    </div>

                    <div className="email">
                        <span><MdEmail /></span>
                        <p>
                            <a href="mailto:mruduljade0@gmail.com">
                                mruduljade0@gmail.com
                            </a>
                        </p>
                    </div>

                    <div className="location">
                        <span><GoHome /></span>
                        <p>At Post Pimpali Khurd (Ganesh Nagar), 415604</p>
                    </div>

                    <div className="github">
                        <span><GrGithub /></span>
                        <p>
                            <a
                                href="https://github.com/mruduljade12"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                mruduljade12
                            </a>
                        </p>
                    </div>

                </div>

                <div className="send-email">

                    <h2>Let's Connect!</h2>

                    <p>
                        I'm always interested in exploring new opportunities,
                        working on exciting projects and connecting with
                        like-minded people.
                    </p>

                    <p>
                        Whether you have a project idea, a job opportunity,
                        or simply want to discuss technology, feel free
                        to reach out.
                    </p>

                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mruduljade0@gmail.com">
                        <button type="button">
                            Get In Touch
                        </button>
                    </a>

                </div>

            </div>

        </div>

    );

};

export default Contact;
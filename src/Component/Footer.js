import React from "react";

function Footer() {
  return (
    <div>
      <div className="footer_bg">
        <div className="container">
          <div className="row pt-3 pb-4">
            <div className="col-lg-6">
            <nav className="navbar d-flex justify-content-end pt-0">
            <ul className="nav-list">
              <li className="nav-item">
                <a href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a href="#about">About Me</a>
              </li>
              <li className="nav-item">
                <a href="#education">Education</a>
              </li>
              <li className="nav-item">
                <a href="#skills">My Skills</a>
              </li>
              <li className="nav-item">
                <a href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a href="#contact">Contact Us</a>
              </li>
            </ul>
          </nav>
            </div>
            <div className="col-lg-6 d-flex justify-content-end">
              <div className="Copyright">
                <p className="m-0">
                  <a href="" className="text-decoration-none">
                    Copyright © Developer X | Designed by{" "}
                  </a>
                  - Powered by &nbsp;
                  <a href="">Webflow</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;

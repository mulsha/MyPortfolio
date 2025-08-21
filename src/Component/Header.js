import React from "react";

const Header = () => {
  return (
    <header className="header position-fixed w-100" style={{zIndex: "1"}}>
      <div className="container">
        <div className="row">
          <div className="logo col-4 d-flex align-items-center">
            <a href="#home" className="text-decoration-none"><h1>Mulsha 😎</h1></a>
            
          </div>
          <nav className="navbar col-8 d-flex justify-content-end">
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
      </div>
    </header>
  );
};

export default Header;

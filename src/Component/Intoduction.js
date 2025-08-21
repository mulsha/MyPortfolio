import React from "react";
import Tools_Ring from "../assets/Image/Tools_Ring.png";
import My_Pic from "../assets/Image/My_Pic.png";
import { ReactTyped } from "react-typed";

const Introduction = () => {
  return (
    <div id="home">
      <div className="Introduction_bg_color overflow-hidden pt-lg-5">
        <div className="container pt-lg-5">
          <div className="row py-lg-5 pb-lg-4">
            <div className="col-lg-6 text-white align-content-center">
              <div>
                <span className="Do_you_know">Do You Know Me?</span>
              </div>
              <div className="me-lg-5 mt-lg-3">
                <span className="My_Name">👋 I’m Priyanshi Mulsha</span>
              </div>
              <div>
                <h1 className="Animated_Type py-lg-3">
                  I'm a{" "}
                  <ReactTyped
                    strings={["Frontend Developer", "Backend Developer" , "Full-Stack Developer"]}
                    typeSpeed={100}
                    loop
                    backSpeed={30}
                    cursorChar="|"
                    showCursor={true}
                    className="Animated_Color"
                  />
                </h1>
              </div>
              <div className="me-lg-5 mt-lg-3">
                <p className="Name_Des">
                  in addition to all the branding and marketing features and
                  benefits, my clients get to enjoy the advantages of a
                  time-tested and refined workflow that is custom-tailored to
                  each project!
                </p>
              </div>
            </div>
            <div className="col-lg-6 text-white">
              <div className="position-relative">
                <div className="Animation_Tool ">
                  <div className="Tools_Animation">
                    <img src={Tools_Ring} alt="Tools_Ring"/>
                  </div>
                </div>
                <div
                  className="position-absolute"
                  style={{ bottom: "-100px", left: "70px" }}
                >
                  <img src={My_Pic} alt="My_Pic"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;

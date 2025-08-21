import React from "react";
import project1 from "../assets/Image/project-slide-image.png";
import project2 from "../assets/Image/project-slide-image-2.png";
import project3 from "../assets/Image/project-slide-image-3.png";

function Project() {
  return (
    <div style={{ backgroundColor: "#000000" }} id="projects">
      <div className="Education_Title">
        <div className="flex-wrap row justify-content-center py-lg-4 align-items-normal m-0 overflow-hidden">
          <div
            className="col-lg-7"
            style={{
              overflowWrap: "break-word",
              wordWrap: "break-word",
              marginLeft: "10%",
            }}
          >
            <div
              className=""
              style={{
                overflowWrap: "break-word",
                wordWrap: "break-word",
                lineHeight: "1",
              }}
            >
              <h4
                className="My_Education"
                style={{
                  overflowWrap: "break-word",
                  wordWrap: "break-word",
                  lineHeight: "1",
                }}
              >
                <p
                  className="text-uppercase d-inline-block me-5 line_left"
                  data-aos="fade-right"
                >
                  My Projects
                </p>
                {/* <br /> */}
                {/* <p
                    className="text-uppercase d-inline-block"
                    data-aos="fade-up"
                  >
                    
                  </p> */}
                {/* &nbsp; */}
                {/* <p
                    className="text-uppercase d-inline-block"
                    data-aos="fade-up"
                    style={{ color: "#ffbd39" }}
                  >
                    work
                  </p> */}
                <p
                  className="text-uppercase d-inline-block line_right"
                  style={{ overflowWrap: "break-word", color: "#ffbd39" }}
                  data-aos="fade-left"
                >
                  And Work
                </p>
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="d-flex flex-wrap justify-content-center">
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
          <div className="col-lg-4 pb-lg-5 d-flex justify-content-center">
            <div className="col-lg-11 Sub_Work_Box">
              <img src={project1} alt="project1"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Project;

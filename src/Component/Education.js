import React, { useEffect } from "react";
import AOS from "aos";
import Graduate from "../assets/Image/graduate-hat.png";
import Dwarkesh from "../assets/Image/DS logo.png";
import Degree from "../assets/Image/degree.png";
import Infinity from "../assets/Image/infinity.png";
function Education() {
  useEffect(() => {
    AOS.init({
      duration: 2000, // Animation duration
      offset: 120, // Offset from the original trigger point
      easing: "ease-in-out", // Animation easing
      once: true, // Whether animation should happen only once
    });
  }, []);

  return (
    <section className="Education_bg pt-lg-5" id="education">
      <div>
        <div className="Education_Title">
          <div className="flex-wrap row justify-content-center align-items-normal m-0 overflow-hidden">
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
                    My Education
                  </p>
                  <p
                    className="text-uppercase d-inline-block"
                    data-aos="fade-up"
                  >
                    And
                  </p>
                  &nbsp;
                  <p
                    className="text-uppercase d-inline-block"
                    data-aos="fade-up"
                    style={{ color: "#ffbd39" }}
                  >
                    work
                  </p>
                  <p
                    className="text-uppercase d-inline-block line_right"
                    style={{ overflowWrap: "break-word", color: "#ffbd39" }}
                    data-aos="fade-left"
                  >
                    Experience
                  </p>
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row d-lg-flex justify-content-center">
            <div className="col-lg-10 py-5 prl-80">
              <div>
                <div className="Education_SubBox position-relative d-lg-flex">
                  <div
                    style={{ height: "105%" }}
                    className="Education_Line"
                  ></div>
                  <div
                    data-aos="fade-right"
                    className="Apple_Box col-lg-6 text-lg-end align-content-center"
                  >
                    <div className="d-inline-flex mb-2">
                      <div className="d-flex text-lg-end">
                        <div className="AIcon_Box">
                          <img src={Dwarkesh} height={40} alt="Dwarkesh"/>
                        </div>
                      </div>
                    </div>
                    <p className="Edu_Title">DwarkeshSoft</p>
                    <p className="Edu_Des">June 2024</p>
                  </div>
                  <div
                    data-aos="fade-left"
                    className="Apple_Box col-lg-6 text-lg-start align-content-center"
                  >
                    <p className="Edu_Title">Full-Stack Developer</p>
                    <p className="Expre_Des">
                      Full Stack Developer intern and employee at DwarkeshSoft,
                      working on both front-end and back-end development to
                      build scalable web applications.
                    </p>
                  </div>
                </div>

                <div className="Education_SubBox position-relative d-lg-flex">
                  <div
                    style={{ height: "105%" }}
                    className="Education_Line"
                  ></div>
                  <div
                    data-aos="fade-right"
                    className="Apple_Box col-lg-6 text-lg-end align-content-center"
                  >
                    <p className="Edu_Title">Flutter Developer</p>
                    <p className="Expre_Des">
                      Flutter developer with 1 year of experience building
                      cross-platform mobile apps, proficient in Dart, focusing
                      on performance and user experience.
                    </p>
                  </div>
                  <div
                    data-aos="fade-left"
                    className="Apple_Box col-lg-6 text-lg-start align-content-center"
                  >
                    <div className="d-inline-flex mb-2">
                      <div className="d-flex text-lg-end">
                        <div className="AIcon_Box">
                          <img src={Infinity} height={40} alt="Infinity"/>
                        </div>
                      </div>
                    </div>
                    <p className="Edu_Title">Infinity Technology</p>
                    <p className="Edu_Des">Jan 2023 – Jan 2024</p>
                  </div>
                </div>

                <div className="Education_SubBox position-relative d-lg-flex">
                  <div
                    style={{ height: "105%" }}
                    className="Education_Line"
                  ></div>
                  <div
                    data-aos="fade-right"
                    className="Apple_Box col-lg-6 text-lg-end align-content-center"
                  >
                    <div className="d-inline-flex mb-2">
                      <div className="d-flex text-lg-end">
                        <div className="AIcon_Box">
                          <img src={Degree} height={40} alt="Degree"/>
                        </div>
                      </div>
                    </div>
                    <p className="Edu_Title">
                      Babasaheb Ambedkar Open University{" "}
                    </p>
                    <p className="Edu_Des">Aug 2024 - Pursuing</p>
                  </div>
                  <div
                    data-aos="fade-left"
                    className="Apple_Box col-lg-6 text-lg-start align-content-center"
                  >
                    <p className="Edu_Title">
                      Master of Science in Information Technology(Msc IT)
                    </p>
                    <p className="Expre_Des">
                      Currently pursuing a Master of Science in Information
                      Technology, enhancing skills in software development, data
                      analysis, and system design.
                    </p>
                  </div>
                </div>

                <div className="Education_SubBox position-relative d-lg-flex">
                  <div
                    style={{ height: "105%" }}
                    className="Education_Line"
                  ></div>
                  <div
                    data-aos="fade-right"
                    className="Apple_Box col-lg-6 text-lg-end align-content-center"
                  >
                    <p className="Edu_Title">
                      Bachelor of Computer Applications
                    </p>
                    <p className="Expre_Des">
                      A three-year undergraduate program focused on computer
                      science and IT, web development, and software engineering
                      to build a career in technology.
                    </p>
                  </div>
                  <div
                    data-aos="fade-left"
                    className="Apple_Box col-lg-6 text-lg-start align-content-center"
                  >
                    <div className="d-inline-flex mb-2">
                      <div className="d-flex text-lg-end">
                        <div className="AIcon_Box">
                          <img src={Graduate} height={40} alt="Graduate"/>
                        </div>
                      </div>
                    </div>
                    <p className="Edu_Title">Saurashtra University</p>
                    <p className="Edu_Des">Jan 2020 - March 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;

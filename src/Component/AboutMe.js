import React from "react";
import Aboutme from "../assets/Image/AboutMe.png";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";

function AboutMe() {
  return (
    <div id="about">
      <div className="About_bg">
        <div>
          <div className="row py-lg-5 m-0">
            <div className="col-12 p-0">
              <div className="AboutMe">
                {/* <h5>About Me</h5> */}
                <div className="Education_Title">
                  <div className="flex-wrap row justify-content-center align-items-normal m-0 overflow-hidden">
                    <div
                      className="col-lg-8"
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
                            style={{ color: "#ffbd39" }}
                          >
                            About Me
                          </p>
                          {/* <p
                            className="text-uppercase d-inline-block"
                            data-aos="fade-up"
                          >
                            creating digital
                          </p> */}

                          <p
                            className="text-uppercase d-inline-block line_right"
                            style={{
                              overflowWrap: "break-word",
                            }}
                            data-aos="fade-left"
                          >
                            creating digital
                          </p>
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="container d-flex">
                  <div className="col-lg-6 align-content-center">
                    <h2>
                      Hello! I'm <span>Priyanshi Mulsha.</span> <br />
                      I'm Professional Full Stack Developer &amp;{" "}
                      <span>Freelancer.</span>
                    </h2>
                    <p>
                      Hi there! I’m Priyanshi Mulsha. I am a full-stack
                      developer. I love all things design and technology, and I
                      specialize in crafting stunning websites that look great
                      and function seamlessly.
                    </p>
                    <p>
                      {" "}
                      Morbi ac ante neque. In porttitor imperdiet blandit.
                      Aliquam laoreet rutrum mattis. Pellentesque id ligula et
                      purus tincidunt tempus a nec purus
                    </p>
                    <div className="About_Social mt-20">
                      <span>Flow Me :</span>
                      <ul className="p-0 col-lg-4 d-flex justify-content-between">
                        <li>
                          <a href="#">
                            <div className="About_Icon">
                              <FaFacebookF
                                style={{ fontSize: "16px", color: "#fff" }}
                              />
                            </div>
                          </a>
                        </li>
                        <li>
                          <a href="">
                            <div className="About_Icon">
                              <FaTwitter
                                style={{ fontSize: "16px", color: "#fff" }}
                              />
                            </div>
                          </a>
                        </li>
                        <li>
                          <a href="">
                            <div className="About_Icon">
                              <FaInstagram
                                style={{ fontSize: "16px", color: "#fff" }}
                              />
                            </div>
                          </a>
                        </li>
                        <li>
                          <a href="">
                            <div className="About_Icon">
                              <FaDribbble
                                style={{ fontSize: "16px", color: "#fff" }}
                              />
                            </div>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="About_Info_Btn mt-30">
                      <a href="">
                        <button className="Btn_1">Hire Me</button>
                      </a>
                      <a href="" style={{ marginLeft: "20px" }}>
                        <button className="Btn_2">Dwonload Cv</button>
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6 d-flex justify-content-end">
                    <img src={Aboutme} alt="AboutMe"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;

import React from "react";
import Profile_Avtar from "../assets/Image/Intersect.png";

function Contact() {
  return (
    <div id="contact">
      <div className="Contact_Bg" style={{ backgroundColor: "#181818" }}>
        <div className="container">
          <div className="row pt-lg-5">
            <div className="col-6">
              <div className="d-flex align-items-center mb-40">
                <img
                  src={Profile_Avtar}
                  alt="Profile_Avtar  "
                  className="Avtar_Circle mr-24"
                />
                <div className="ms-2">
                  <div className="Name_Text mg-bottom-8px">Priyanshi</div>
                  <div className="Name_Des_Contact">
                    Full Stack Developer
                  </div>
                </div>
              </div>
              <div className="Contact_Social"></div>
            </div>
            <div className="col-lg-6 d-flex justify-content-center">
              <div>
                <div>
                  <a href="" className="Get_Touch">
                    <div>Get in touch</div>
                  </a>
                  <div className="Contact_Box d-lg-flex">
                    <div className="Email_Box">
                      <div>
                        <span>EMAIL ME:</span>
                      </div>
                      <div>
                        <a
                          href=""
                          className="position-relative d-inline-block mt-2 Email_Link"
                        >
                          <div>contact@john.com</div>
                          <div className="Line_wrapper">
                            <div className="Underline"></div>
                          </div>
                        </a>
                      </div>
                    </div>
                    <div className="Email_Box">
                      <div>
                        <span>CALL ME:</span>
                      </div>
                      <div>
                        <a
                          href=""
                          className="position-relative d-inline-block mt-2 Email_Link"
                        >
                          <div>+91-98241 57683</div>
                          <div className="Line_wrapper">
                            <div className="Underline"></div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr />
        </div>
      </div>
    </div>
  );
}

export default Contact;

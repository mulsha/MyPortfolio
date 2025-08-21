import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { DiHtml5, DiCss3 } from "react-icons/di";
import { TbBrandJavascript } from "react-icons/tb";
import { FaReact, FaBootstrap, FaPhp } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/pagination";
import Sub_Skill from "./Sub_Skill";

function Skills() {
  return (
    <div style={{ backgroundColor: "#181818" }} className="py-lg-5" id="skills">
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
                  My extensive
                </p>
                <p
                  className="text-uppercase d-inline-block line_right"
                  style={{ overflowWrap: "break-word", color: "#ffbd39" }}
                  data-aos="fade-left"
                >
                  Export skills
                </p>
              </h4>
            </div>
          </div>
        </div>
      </div>
      <Swiper
        slidesPerView={2}
        loop={true}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        className="mySwiper container p-lg-4"
      >
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="HTML" Icon={<DiHtml5 />} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="CSS" Icon={<DiCss3/>} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="Bootstrap" Icon={<FaBootstrap/>} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="JavaScript" Icon={<TbBrandJavascript/>} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="React js" Icon={<FaReact/>} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="PHP" Icon={<FaPhp/>} />
        </SwiperSlide>
        <SwiperSlide className="col-lg-4">
          <Sub_Skill Skill_Name="Node.js" Icon={<FaNodeJs/>} />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Skills;

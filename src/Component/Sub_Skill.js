import React from "react";

function Sub_Skill(props) {
  const { Icon, Skill_Name } = props;
  return (
    <div className="p-5 my-lg-4">
      <div className="Skill_Icon_Circle d-flex justify-content-center align-items-center">
        {Icon}
      </div>
      <div className="text-start mt-lg-4">
        <span className="Skill_Icon_Title">{Skill_Name}</span>
      </div>
      <div className="text-start mt-lg-4">
        <p className="m-0">
          Proficient in crafting semantic, responsive web pages, embedding
          multimedia, and ensuring accessibility and standards compliance.
        </p>
      </div>
      <div className="mt-lg-4 Skill_Line"></div>
    </div>
  );
}

export default Sub_Skill;

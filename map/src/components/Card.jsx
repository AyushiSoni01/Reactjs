import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div className="parent fade-in">
      <div className="card">

        {/* TOP */}
        <div className="top">
          <div className="image-wrapper">
            <img src={props.img} alt="company logo" />
          </div>

          <button className="save-btn">
            Save <Bookmark size={16} />
          </button>
        </div>

        {/* CENTER */}
        <div className="center">
          <h3 className="company">
            {props.company} <span className="time">{props.time}</span>
          </h3>

          <h2 className="post">{props.post}</h2>

          <div className="content">
            <h4 className="tag">{props.tag1}</h4>
            <h4 className="tag">{props.tag2}</h4>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="bottom">
          <div className="salary-info">
            <h3 className="pay">{props.pay}</h3>
            <p className="location">{props.location}</p>
          </div>

          <button className="apply-btn">Apply Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
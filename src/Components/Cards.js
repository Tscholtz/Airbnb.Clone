import React from "react";
import "./Cards.css";

const Cards = ({ src, title, description }) => {
  return (
    <div className="card">
      <img src={src} alt={title} className="card_img" />
      <div className="card_info">
        <h2>{title}</h2>
        <h4>{description}</h4>
      </div>
    </div>
  );
};

export default Cards;

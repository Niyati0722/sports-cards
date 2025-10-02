// src/components/SportsSection.jsx
import React from "react";
import sports from "../data/sports";

const SportsSection = ({ onSportClick }) => {
  return (
    <div className="sports-grid">
      {sports.map((sport) => (
        <div
          key={sport.id}
          className="sport-card"
          onClick={() => onSportClick(sport)}
        >
          <div className="sport-icon">
            {sport.icon.endsWith(".png") || sport.icon.endsWith(".jpg") ? (
              <img src={sport.icon} alt={sport.name} />
            ) : (
              <span style={{ fontSize: "40px" }}>{sport.icon}</span>
            )}
          </div>
          <div className="sport-name">{sport.name}</div>
        </div>
      ))}
    </div>
  );
};

export default SportsSection;
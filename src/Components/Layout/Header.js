import React from "react";
import "./Header.css";
import LanguageIcon from "@mui/icons-material/Language";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ProfileMenu from "../ProfileMenu";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate(); 

  return (
    <div className="header">
      <img
        className="header_logo"
        src="https://1000logos.net/wp-content/uploads/2017/08/Airbnb-Logo.png"
        alt="Airbnb logo"
      />

      <div className="header_center">
        <p>Places to stay</p>
        <p>Experiences</p>
        <p>Online Experiences</p>
      </div>

      <div className="header_right">
        <p onClick={() => navigate("/login")} style={{ cursor: "pointer" }}>
          Become a host
        </p>
        <LanguageIcon />
        <ProfileMenu />
      </div>
    </div>
  );
};

export default Header;

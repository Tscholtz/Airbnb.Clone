import React, { useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import "./ProfileMenu.css";

const ProfileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="profile-menu">
      <div className="profile-trigger" onClick={() => setOpen(!open)}>
        <AccountCircleIcon className="profile-icon" />
        <span className="profile-label">Welcome, Taryn</span>
      </div>

      {open && (
        <div className="dropdown">
          <a href="/reservations">View Reservations</a>
          <a href="/profile">Profile</a>
          <a href="/help">Help</a>
          <hr />
          <a href="/logout">Logout</a>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;

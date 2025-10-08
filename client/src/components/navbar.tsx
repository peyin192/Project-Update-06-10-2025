import React, { useState } from "react";
import "./navbar.css";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

const Navbar: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Bạn có chắc chắn muốn đăng xuất?");
    if (confirmLogout) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUser");
      navigate("/login");
    }
  };

  return (
    <div className="navbar">
      <div className="nav-right">
        <button className="icon-btn">
          <FaBell size={20} color="gray" />
        </button>

        {/* Avatar */}
        <div className="avatar-wrapper">
          <img
            src="https://i.pravatar.cc/40"
            alt="avatar"
            className="avatar"
            onClick={() => setShowMenu(!showMenu)}
          />

          {/* Dropdown menu */}
          {showMenu && (
  <div className="dropdown-menu">
    <button className="logout-btn" onClick={handleLogout}>
      <FaSignOutAlt className="logout-icon" />
      Log out
    </button>
  </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

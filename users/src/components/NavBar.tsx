import { NavLink, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import menu from "../assets/icons/menu.svg";
import close from "../assets/icons/close.svg";
import OpenMed from "../assets/icons/OpenMedLight.png";

export const NavBar = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<string | null>(null);

  useEffect(() => {
    try {
      const userDataString = localStorage.getItem("userData");
      if (userDataString) {
        const userData = JSON.parse(userDataString);
        if (userData && userData.profile) {
          setProfile(userData.profile);
        } else {
          setProfile(null); // Set to null if profile is missing or empty
        }
        if (!userData) {
          navigate("/");
        }
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Error parsing userData:", error);
      navigate("/");
    }
  }, [navigate]);

  //logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav>
      <NavLink to="/home">
        <img id="logo" src={OpenMed} alt="logo" />
      </NavLink>
      <input type="checkbox" id="sidebar-active" />
      <label htmlFor="sidebar-active" className="open-sidebar-button">
        <img className="icons" src={menu} />
      </label>
      <label htmlFor="sidebar-active" id="overlay"></label>
      <div className="links-container">
        <label htmlFor="sidebar-active" className="close-sidebar-button">
          <img className="icons" src={close} />
        </label>
        <NavLink className="title" to="/home">
          Home
        </NavLink>
        <NavLink className="title" to="/openmed">
          Chat with OpenMed
        </NavLink>
        <NavLink className="title" to="/book">
          Book a Doctor
        </NavLink>
        <NavLink className="title" to="/history">
          History
        </NavLink>
        <div className="dropdown">
          <button
            className="btn"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <img className="profile" src={profile || ""} alt="user-profile" />
          </button>
          <ul className="dropdown-menu">
            <li>
              <Link to={"/profile"} className="dropdown-item">
                Profile
              </Link>
            </li>

            <li>
              <button className="btn dropdown-item" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

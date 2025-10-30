import React from "react";
import { Link } from "react-router-dom";
import menu_icon from "../../assets/menu.png";
import search_icon from "../../assets/search.png";
import logo from "../../assets/logo.png";
import upload_icon from "../../assets/upload.png";
import more_icon from "../../assets/more.png";
import notification_icon from "../../assets/notification.png";
import profile_icon from "../../assets/jack.png";
import youtube_logo from "../../assets/youtube_logo.jpg";

const Navbar = ({ setSidebar }) => {
  return (
    <nav className="flex items-center justify-between px-4 py-2 bg-white shadow-md sticky top-0 z-10">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        <img
          onClick={() => setSidebar((prev) => (prev === false ? true : false))}
          src={menu_icon}
          alt="menu"
          className="w-[22px] cursor-pointer hidden md:block"
        />
        <Link to="/">
          <img src={youtube_logo} alt="logo" className="w-[120px] md:w-[130px]" />
        </Link>
      </div>

      {/* Middle Section */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center border-2 border-gray-300 rounded-full px-3 py-1">
          <input
            type="text"
            placeholder="Search"
            className="w-[200px] md:w-[400px] outline-none bg-transparent text-sm"
          />
          <img src={search_icon} alt="search" className="w-[15px] ml-2" />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        <img
          src={upload_icon}
          alt="upload"
          className="hidden md:block w-[25px] cursor-pointer"
        />
        <img
          src={more_icon}
          alt="more"
          className="hidden md:block w-[25px] cursor-pointer"
        />
        <img
          src={notification_icon}
          alt="notification"
          className="hidden md:block w-[25px] cursor-pointer"
        />
        <img
          src={profile_icon}
          alt="user"
          className="w-[30px] rounded-full cursor-pointer"
        />
      </div>
    </nav>
  );
};

export default Navbar;

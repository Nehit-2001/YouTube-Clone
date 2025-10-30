import React from "react";
import home from "../../../assets/home.png";
import game_icon from "../../../assets/game_icon.png";
import automobiles from "../../../assets/automobiles.png";
import sports from "../../../assets/sports.png";
import entertainment from "../../../assets/entertainment.png";
import tech from "../../../assets/tech.png";
import music from "../../../assets/music.png";
import blogs from "../../../assets/blogs.png";
import news from "../../../assets/news.png";
import jack from "../../../assets/jack.png";
import simon from "../../../assets/simon.png";
import tom from "../../../assets/tom.png";

const Sidebar = ({ sidebar, category, setCategory }) => {
  return (
    <div
      className={`${
        sidebar ? "w-[15%]" : "w-[5%]"
      } bg-white fixed top-[5px] h-screen pt-[70px] pl-[2%] transition-all duration-300 hidden md:block`}
    >
      {/* Shortcut Links */}
      <div>
        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 0 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(0)}
        >
          <img src={home} alt="home" className="w-5 mr-5" />
          {sidebar && <p>Home</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 20 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(20)}
        >
          <img src={game_icon} alt="gaming" className="w-5 mr-5" />
          {sidebar && <p>Gaming</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 2 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(2)}
        >
          <img src={automobiles} alt="automobiles" className="w-5 mr-5" />
          {sidebar && <p>Automobiles</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 17 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(17)}
        >
          <img src={sports} alt="sports" className="w-5 mr-5" />
          {sidebar && <p>Sports</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 24 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(24)}
        >
          <img src={entertainment} alt="entertainment" className="w-5 mr-5" />
          {sidebar && <p>Entertainment</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 28 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(28)}
        >
          <img src={tech} alt="technology" className="w-5 mr-5" />
          {sidebar && <p>Technology</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 10 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(10)}
        >
          <img src={music} alt="music" className="w-5 mr-5" />
          {sidebar && <p>Music</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 22 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(22)}
        >
          <img src={blogs} alt="blogs" className="w-5 mr-5" />
          {sidebar && <p>Blogs</p>}
        </div>

        <div
          className={`flex items-center mb-5 w-fit flex-wrap cursor-pointer ${
            category === 25 ? "border-b-4 border-red-500 pb-0.5" : ""
          }`}
          onClick={() => setCategory(25)}
        >
          <img src={news} alt="news" className="w-5 mr-5" />
          {sidebar && <p>News</p>}
        </div>

        <hr className="border-0 h-0.5 bg-gray-300 w-[85%]" />
      </div>

      {/* Subscribe List */}
      {sidebar && (
        <div className="mt-5">
          <h3 className="text-[15px] text-gray-600 mb-5">Subscribe</h3>
          <div className="flex items-center mb-5 cursor-pointer">
            <img src={jack} alt="PewDiePie" className="w-[25px] rounded-full mr-5" />
            <p>PewDiePie</p>
          </div>
          <div className="flex items-center mb-5 cursor-pointer">
            <img src={simon} alt="MrBeast" className="w-[25px] rounded-full mr-5" />
            <p>MrBeast</p>
          </div>
          <div className="flex items-center mb-5 cursor-pointer">
            <img src={tom} alt="Justin Bieber" className="w-[25px] rounded-full mr-5" />
            <p>Justin Bieber</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;

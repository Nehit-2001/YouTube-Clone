import React, { useState } from "react";
import Sidebar from "../../Component/NavBar/SideBar/Sidebar";
import Feed from "../../Component/Feed/Feed";

const Home = ({ sidebar }) => {
  const [category, setCategory] = useState(0);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar sidebar={sidebar} category={category} setCategory={setCategory} />

      {/* Main Feed Section */}
      <div
        className={`bg-[#f9f9f9] w-full py-5 ${
          sidebar ? "pl-[17%] pr-[2%]" : "pl-[7%] pr-[2%]"
        } md:pl-[5%] md:pr-[5%]`}
      >
        <Feed category={category} />
      </div>
    </div>
  );
};

export default Home;

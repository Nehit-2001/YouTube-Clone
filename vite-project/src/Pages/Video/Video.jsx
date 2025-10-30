import React from "react";
import PlayVideo from "../../Component/PlayVideo/playVideo";
import Recommended from "../../Component/Recommended/Recommended";
import { useParams } from "react-router-dom";

const Video = () => {
  const { videoId, categoryId } = useParams();

  return (
    <div className="bg-[#F9F9F9] min-h-screen flex justify-center">
      <div className="w-full max-w-[1400px] flex flex-wrap justify-between px-[3%] md:px-[5%] py-6">
        {/* Main Video Player */}
        <div className="flex-[0.7] min-w-[600px] max-w-full">
          <PlayVideo videoId={videoId} />
        </div>

        {/* Recommended Sidebar */}
        <div className="flex-[0.3] w-full md:w-auto mt-6 md:mt-0">
          <Recommended categoryId={categoryId} />
        </div>
      </div>
    </div>
  );
};

export default Video;

import React, { useEffect, useState } from "react";
import { API_KEY, converter } from "../../Data";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);

  const fetchData = async () => {
    const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;
    await fetch(relatedVideo_url)
      .then((res) => res.json())
      .then((data) => setApiData(data.items));
  };

  useEffect(() => {
    fetchData();
  }, [categoryId]);

  return (
    <div className="flex-[0.3] w-full md:w-auto mt-4 md:mt-0 max-h-[85vh] overflow-y-auto pr-2 custom-scrollbar">
      {apiData.map((item, index) => (
        <Link
          to={`/video/${item.snippet.categoryId}/${item.id}`}
          key={index}
          className="flex justify-between items-start mb-3 hover:bg-gray-100 rounded-lg p-2 transition duration-200"
        >
          {/* Thumbnail */}
          <img
            src={item.snippet.thumbnails.medium.url}
            alt={item.snippet.title}
            className="w-[48%] rounded-md object-cover hover:scale-[1.03] transition-transform duration-200"
          />

          {/* Video Info */}
          <div className="w-[48%]">
            <h4 className="text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2">
              {item.snippet.title}
            </h4>
            <p className="text-[12px] text-gray-600 mt-0.5">
              {item.snippet.channelTitle}
            </p>
            <p className="text-[12px] text-gray-500">
              {converter(item.statistics.viewCount)} views
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Recommended;

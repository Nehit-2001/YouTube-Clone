import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_KEY, converter } from "../../Data";
import moment from "moment";

const Feed = ({ category }) => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&videoCategoryId=${category}&key=${API_KEY}`;
    await fetch(videoList_url)
      .then((res) => res.json())
      .then((data) => setData(data.items));
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-5 gap-y-10 mt-5 px-2 md:px-4">
      {data?.map((item, index) => {
        const duration = item.contentDetails?.duration || "";
        const formattedDuration = duration
          .replace("PT", "")
          .replace("H", ":")
          .replace("M", ":")
          .replace("S", "");

        return (
          <Link
            key={index}
            to={`video/${item.snippet.categoryId}/${item.id}`}
            className="group block"
          >
            {/* Thumbnail with Duration Overlay */}
            <div className="relative overflow-hidden rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300">
              <img
                src={item.snippet.thumbnails.medium.url}
                alt={item.snippet.title}
                className="w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {formattedDuration && (
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[11px] px-1.5 py-0.5 rounded-md font-medium">
                  {formattedDuration}
                </span>
              )}
            </div>

            {/* Channel Info + Text */}
            <div className="flex mt-3 items-start gap-3">
              {/* Channel Logo (using thumbnail as placeholder if no logo) */}
              <img
                src={item.snippet.thumbnails.default.url}
                alt={item.snippet.channelTitle}
                className="w-[35px] h-[35px] rounded-full object-cover"
              />

              {/* Video Details */}
              <div className="flex-1">
                <h2 className="text-[15px] md:text-[16px] font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-red-500 transition-colors duration-200">
                  {item.snippet.title}
                </h2>
                <h3 className="text-[13px] text-gray-600 mt-1">
                  {item.snippet.channelTitle}
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  {converter(item.statistics.viewCount)} views •{" "}
                  {moment(item.snippet.publishedAt).fromNow()}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Feed;

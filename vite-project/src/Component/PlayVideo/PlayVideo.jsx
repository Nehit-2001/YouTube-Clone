import React, { useEffect, useState } from "react";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import { API_KEY, converter } from "../../Data";
import moment from "moment";
import { useParams } from "react-router-dom";

const PlayVideo = () => {
  const { videoId } = useParams();

  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);
  const [showMore, setShowMore] = useState(false);

  const fetchVideoData = async () => {
    const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(videoDetails_url)
      .then((res) => res.json())
      .then((data) => setApiData(data.items[0]));
  };

  const fetchChannelData = async () => {
    if (!apiData) return;
    const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
    await fetch(channelData_url)
      .then((res) => res.json())
      .then((data) => setChannelData(data.items[0]));

    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`;
    await fetch(comment_url)
      .then((res) => res.json())
      .then((data) => setCommentData(data.items));
  };

  useEffect(() => {
    fetchVideoData();
  }, [videoId]);

  useEffect(() => {
    fetchChannelData();
  }, [apiData]);

  return (
    <div className="flex-[0.7]">
      {/* 🎬 Video Player */}
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="w-full h-[37vh] md:h-[40vh] rounded-lg"
      ></iframe>

      {/* 🧾 Video Title */}
      <h3 className="mt-3 font-semibold text-[20px] md:text-[22px] text-gray-900">
        {apiData ? apiData.snippet.title : "Title Here"}
      </h3>

      {/* 📊 Video Info */}
      <div className="flex flex-wrap items-center justify-between text-sm text-gray-600 mt-3">
        <p>
          {apiData ? converter(apiData.statistics.viewCount) : "12K"} views •{" "}
          {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ""}
        </p>
        <div className="flex items-center flex-wrap gap-3 mt-2 md:mt-0">
          <span className="flex items-center gap-1">
            <img src={like} alt="like" className="w-5" />
            {apiData ? converter(apiData.statistics.likeCount) : "134"}
          </span>
          <span className="flex items-center gap-1">
            <img src={dislike} alt="dislike" className="w-5" /> 2
          </span>
          <span className="flex items-center gap-1">
            <img src={share} alt="share" className="w-5" /> Share
          </span>
          <span className="flex items-center gap-1">
            <img src={save} alt="save" className="w-5" /> Save
          </span>
        </div>
      </div>

      <hr className="border-t border-gray-300 my-3" />

      {/* 👤 Publisher Info */}
      <div className="flex items-center mt-5">
        <img
          src={channelData ? channelData.snippet.thumbnails.default.url : ""}
          alt="channel"
          className="w-10 h-10 rounded-full mr-4"
        />
        <div className="flex-1 leading-tight">
          <p className="text-black font-semibold text-[17px]">
            {apiData ? apiData.snippet.channelTitle : ""}
          </p>
          <span className="text-gray-600 text-sm">
            {channelData ? converter(channelData.statistics.subscriberCount) : ""}{" "}
            Subscribers
          </span>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-full transition">
          Subscribe
        </button>
      </div>

      {/* 📃 Video Description (with Show More / Less) */}
      <div className="pl-0 md:pl-14 mt-4">
        {apiData && (
          <>
            <p
              className={`text-sm text-gray-700 whitespace-pre-line transition-all duration-300 ${
                showMore ? "" : "line-clamp-3"
              }`}
            >
              {apiData.snippet.description}
            </p>
            <button
              onClick={() => setShowMore(!showMore)}
              className="text-sm text-gray-600 font-semibold mt-1 hover:text-red-500"
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </>
        )}

        <hr className="border-t border-gray-300 my-3" />
        <h4 className="text-sm text-gray-700 font-semibold mb-4">
          {apiData ? converter(apiData.statistics.commentCount) : "120"} Comments
        </h4>

        {/* 💬 Comments */}
        {commentData?.map((item, index) => (
          <div key={index} className="flex items-start gap-3 mb-5">
            <img
              src={item.snippet.topLevelComment.snippet.authorProfileImageUrl}
              alt="user"
              className="w-[35px] h-[35px] rounded-full"
            />
            <div>
              <h3 className="text-[14px] font-semibold mb-1">
                {item.snippet.topLevelComment.snippet.authorDisplayName}
                <span className="text-[12px] text-gray-500 ml-2 font-medium">
                  {moment(
                    item.snippet.topLevelComment.snippet.publishedAt
                  ).fromNow()}
                </span>
              </h3>
              <p className="text-sm text-gray-700 mb-2">
                {item.snippet.topLevelComment.snippet.textDisplay.slice(0, 250)}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <img src={like} alt="like" className="w-5" />
                  {item.snippet.topLevelComment.snippet.likeCount}
                </span>
                <img src={dislike} alt="dislike" className="w-5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayVideo;

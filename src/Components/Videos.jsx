import { use, useEffect, useState } from "react";
import axios from "axios";
import PlayVideos from "./PlayVIdeos";
import Testing from "./Testing";

const Videos = () => {

  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  const [VideosCount,setVideosCount] = useState(20);

  const API_KEY = "AIzaSyDOyU3X3OAhNjzW_2T4fv_1kOFuDAlLC_A";
  const REGION_CODE = "IN";
  // const MAX_RESULTS = 20;

  useEffect(() => {
    fetchTrendingVideos();
  }, [VideosCount]);

  useEffect(() => {
    console.log("Testing");
  }, [ VideosCount]);

  const fetchTrendingVideos = async () => {

    try {

      const response = await axios.get(
        "https://www.googleapis.com/youtube/v3/videos",
        {
          params: {
            part: "snippet,contentDetails,statistics",
            chart: "mostPopular",
            maxResults: VideosCount,
            
            regionCode: REGION_CODE,
            key: API_KEY,
          },
        }
      );

      setVideos(response.data.items);

    } catch (error) {

      console.log(error);

    }
  };


  const fetchRelatedVideos = async (title) => {

    try {

      const response = await axios.get(
        "https://www.googleapis.com/youtube/v3/search",
        {
          params: {
            part: "snippet",
            type: "video",
            q: title,
            maxResults: 10,
            key: API_KEY,
          },
        }
      );

      setRecommendedVideos(response.data.items);

    } catch (error) {

      console.log(error);

    }
  };



  const formatViews = (views) => {

    views = Number(views);

    if (views >= 1000000) {
      return (views / 1000000).toFixed(1) + "M views";
    }

    if (views >= 1000) {
      return (views / 1000).toFixed(1) + "K views";
    }

    return views + " views";
  };



  const timeAgo = (dateStr) => {

    const now = new Date();
    const then = new Date(dateStr);

    const diffMs = now - then;

    const diffDays = Math.floor(
      diffMs / (1000 * 60 * 60 * 24)
    );

    const diffMonths = Math.floor(diffDays / 30);

    const diffYears = Math.floor(diffMonths / 12);

    if (diffDays < 30) {
      return `${diffDays} days ago`;
    }

    if (diffMonths < 12) {
      return `${diffMonths} months ago`;
    }

    return `${diffYears} years ago`;
  };



  const openVideo = (videoId, title) => {

    setSelectedVideo(videoId);

    fetchRelatedVideos(title);
  };

  return (

    <div className="p-5">
        <div>
          <input type="text" placeholder="Search"   value={VideosCount} onChange={(e) => setVideosCount(e.target.value)} className="w-full px-4 py-2 outline-none border border-gray-300 rounded-lg"/>
        </div>

      <Testing/>
      {selectedVideo && (
        <PlayVideos selectedVideo={selectedVideo} setSelectedVideo={setSelectedVideo}/>

      )}



      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {videos.map((video) => (

          <div
            key={video.id}
            className="cursor-pointer"
            onClick={() =>
              openVideo(
                video.id,
                video.snippet.title
              )
            }
          >



            <div className="relative">

              <img
                src={video.snippet.thumbnails.high.url}
                alt="thumbnail"
                className="w-full h-52 object-cover rounded-xl"
              />

            </div>



            <div className="flex gap-3 mt-3">

              <img
                src="https://i.pravatar.cc/40"
                alt="channel"
                className="w-10 h-10 rounded-full"
              />

              <div>

                <h2 className="font-semibold text-sm line-clamp-2">
                  {video.snippet.title}
                </h2>

                <p className="text-sm text-gray-600 mt-1">
                  {video.snippet.channelTitle}
                </p>

                <p className="text-sm text-gray-600">
                  {formatViews(video.statistics.viewCount)}
                </p>

                <p className="text-sm text-gray-600">
                  {timeAgo(video.snippet.publishedAt)}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Videos;
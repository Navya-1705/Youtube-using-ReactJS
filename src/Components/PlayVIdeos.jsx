import React from "react";

const PlayVideos = ({ selectedVideo, setSelectedVideo }) => {
  return (
    <div className="mb-8">

          <button onClick={()=>setSelectedVideo(null)}
          className="mb-4 px-4 py-2 bg-black text-white rounded-lg">Back</button>

          <iframe
            width="50%"
            height="350"
            src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
            title="YouTube player"
            allowFullScreen
            className="rounded-2xl"
          ></iframe>
  
        </div>
  );
};

export default PlayVideos;
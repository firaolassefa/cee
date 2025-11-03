import React from "react";

const VideoSection = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-xl group">
        <img
          src="/images/video-thumbnail.jpg"
          alt="Video"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-0 left-0 m-6 bg-pink-500/80 text-white px-4 py-2 rounded-full font-semibold text-sm">
          120 years Of Expertise
        </div>
        <button
          aria-label="Play video"
          className="absolute inset-0 m-auto w-24 h-24 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/90"
        >
          <svg className="w-8 h-8 text-pink-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 3l12 9-12 9V3z" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default VideoSection;

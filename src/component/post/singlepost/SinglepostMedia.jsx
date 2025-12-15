import React, { useState } from "react";
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";

const SinglepostMedia = ({ singlepost }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carousel = singlepost?.children?.data;
  return (
    <div className="w-full">
      {singlepost.media_type === "IMAGE" && (
        <img src={singlepost.media_url} className="object-cover w-auto" />
      )}
      {singlepost.media_type === "VIDEO" && (
        <video
          key={singlepost.id}
          className="object-cover w-full"
          controls
          autoPlay
          playsInline
        >
          <source src={singlepost.media_url} type="video/mp4" />
        </video>
      )}
      {singlepost.media_type === "CAROUSEL_ALBUM" && (
        <div className="relative">
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl"
            onClick={() => {
              setCurrentIndex(
                currentIndex > 0 ? currentIndex - 1 : currentIndex
              );
            }}
          >
            <FaArrowCircleLeft />
          </button>
          <img
            src={carousel[currentIndex].media_url}
            className="object-cover w-auto"
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl"
            onClick={() => {
              setCurrentIndex(
                currentIndex < carousel.length - 1
                  ? currentIndex + 1
                  : currentIndex
              );
            }}
          >
            <FaArrowCircleRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default SinglepostMedia;

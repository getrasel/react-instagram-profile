import React from "react";

const Imgvideo = ({ media_type, media_url }) => {
  return (
    <>
      {media_type !== "VIDEO" && (
        <img src={media_url} className="h-full w-full object-cover" />
      )}
      {media_type === "VIDEO" && (
        <video src={media_url} className="h-full w-full object-cover">
          <source src={media_url} />
        </video>
      )}
    </>
  );
};

export default Imgvideo;

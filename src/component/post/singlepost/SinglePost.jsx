import { FaRegHeart } from "react-icons/fa";
import { FaRegComment } from "react-icons/fa6";
import { BsSend } from "react-icons/bs";
import { FiBookmark } from "react-icons/fi";
import { useContext, useEffect, useState } from "react";
import { CreateToken } from "../../contextapi/Token";
import { GrClose } from "react-icons/gr";
import SinglepostMedia from "./SinglepostMedia";

const SinglePost = ({ singlepost, onClose }) => {
  const token = useContext(CreateToken);
  const [profileurl, setProfileurl] = useState();
  const Profile = async () => {
    const response = await fetch(
      `https://graph.instagram.com/me?fields=profile_picture_url&access_token=${token}`
    );
    const data = await response.json();
    setProfileurl(data.profile_picture_url);
  };
  useEffect(() => {
    Profile();
  }, []);
  return (
    <div>
      <div
        className="bg-black/50 h-screen w-screen fixed top-0 left-0"
        onClick={onClose}
      ></div>
      <div
        onClick={onClose}
        className="fixed top-10 right-10 text-2xl text-white cursor-pointer"
      >
        <GrClose />
      </div>
      <div className="w-260 h-[calc(100vh-50px)] rounded-xl fixed top-1/2 left-1/2 -translate-1/2 overflow-hidden z-10 flex justify-center">
        <div className="flex w-fit h-full bg-gray-900">
          <div className="min-w-80 bg-black h-full inline-flex items-center flex-1">
            <SinglepostMedia singlepost={singlepost} />
          </div>
          <div className="min-w-110 max-w-110 py-5 px-5">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-3 mb-5">
                  <img src={profileurl} className="rounded-full w-10 h-10" />
                  <div className="flex flex-col">
                    <p>{singlepost.username}</p>
                    <p className="text-[14px] mt-4">{singlepost.caption}</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-2xl items-center mb-4">
                  <div className="flex gap-5">
                    <FaRegHeart />
                    <FaRegComment />
                    <BsSend />
                  </div>
                  <div>
                    <FiBookmark />
                  </div>
                </div>
                <div className="flex gap-2 mb-2 text-[15px]">
                  <p>{singlepost.like_count}</p>
                  <p>Liked</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">
                    {new Date(singlepost.timestamp).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;

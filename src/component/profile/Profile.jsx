import { RiLink } from "react-icons/ri";
import { BsThreads } from "react-icons/bs";
import { useContext, useEffect, useState } from "react";
import { CreateToken } from "../contextapi/Token";
const Profile = () => {
  const access_token = useContext(CreateToken);
  const [profileinfo, setProfileinfo] = useState([]);
  const ProfileData = async () => {
    const response = await fetch(
      `https://graph.instagram.com/24903217099374715?fields=id,name,account_type,username,biography,profile_picture_url,followers_count,media_count,follows_count,website&access_token=${access_token}`
    );
    const data = await response.json();
    setProfileinfo(data);
  };
  useEffect(() => {
    ProfileData();
  }, []);
  return (
    <div className="py-14">
      <div className="w-168 mx-auto">
        <div className="flex gap-10 items-center">
          <div className="w-37 h-37">
            <img
              src={profileinfo.profile_picture_url}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold">{profileinfo.username}</h3>
            <p className="pt-2 pb-3 text-[15px]">{profileinfo.name}</p>
            <ul className="flex gap-4 items-center mb-3">
              <li className="flex gap-1.5 items-center">
                <p className="font-medium">{profileinfo.media_count}</p>
                <span>posts</span>
              </li>
              <li className="flex gap-1.5 items-center">
                <p className="font-medium">{profileinfo.followers_count}</p>
                <span>Followers</span>
              </li>
              <li className="flex gap-1.5 items-center">
                <p className="font-medium">{profileinfo.follows_count}</p>
                <span>Following</span>
              </li>
            </ul>
            <p className="text-gray-400 text-sm">{profileinfo.account_type}</p>
            <ul>
              <li>
                {profileinfo.biography?.split("\n").map((bio, idx) => {
                  return (
                    <p key={idx} className="text-[14px]">
                      {bio}
                    </p>
                  );
                })}
              </li>
            </ul>
            <div className="flex gap-4 pt-1 items-center">
              <p className="text-indigo-400 flex items-center gap-2">
                <RiLink />
                <a
                  href="https://linktr.ee/getrasel?utm_source=linktree_profile_share&ltsid=f6410729-e53f-4241-b8a1-8744994961da"
                  target="_blank"
                >
                  {profileinfo.website}
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 items-center my-4">
          <button className="bg-white/20 hover:bg-white/26 duration-100 flex-1 py-3 px-5 rounded-xl text-[14px] font-medium">
            Edit Profile
          </button>
          <button className="bg-white/20 hover:bg-white/26 duration-100 flex-1 py-3 px-5 rounded-xl text-[14px] font-medium">
            View Archive
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

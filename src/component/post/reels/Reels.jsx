import React, { useContext, useEffect, useState } from "react";
import { CreateToken } from "../../contextapi/Token";
import Allpost from "../allpost/BoxLikeComment";
import Selectpost from "../allpost/Selectpost";
import PostSkeleton from "../../PostSkeleton";

const Reels = () => {
  const token = useContext(CreateToken);
  const [selectReels, setSelectReels] = useState();
  const [loading, setLoading] = useState(true);
  const [skeletoncount, setSkeletonCount] = useState(8);
  const [posts, setPosts] = useState([]);
  const reelsitems = async () => {
    try {
      const response = await fetch(
        `https://graph.instagram.com/v24.0/me/media?fields=id,biography,caption,media_type,media_url,thumbnail_url,permalink,timestamp,username,children,media_product_type,like_count,comments_count,profile_picture_url,followers_count,media_count,owner,shortcode,view_count&access_token=${token}`
      );
      const data = await response.json();
      setPosts(data.data);
      setSkeletonCount(data.data.length);
      console.log(data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    reelsitems();
  }, []);
  const videoPosts = posts.filter((items) => items.media_type === "VIDEO");
  console.log(videoPosts);
  const nextprev = videoPosts.indexOf(selectReels);
  const handlePrev = () => {
    if (nextprev > 0) setSelectReels(videoPosts[nextprev - 1]);
  };
  const handleNext = () => {
    if (nextprev < videoPosts.length - 1)
      setSelectReels(videoPosts[nextprev + 1]);
  };
  return (
    <div>
      <Selectpost
        selectpost={selectReels}
        setSelectPost={setSelectReels}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
      <div className="grid grid-cols-4 gap-0.5 rounded-lg overflow-hidden">
        {loading ? (
          <PostSkeleton count={skeletoncount} />
        ) : (
          videoPosts.map((items, index) => {
            return (
              <div
                key={index}
                className="h-84 flex-1 min-w-58 relative group cursor-pointer"
                onClick={() => setSelectReels(items)}
              >
                <video
                  key={items.id}
                  src={items.media_url}
                  className="h-full w-full object-cover"
                >
                  <source src={items.media_url} />
                </video>
                <Allpost
                  like={items.like_count}
                  comment={items.comments_count}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Reels;

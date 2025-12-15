import { useContext, useEffect, useState } from "react";
import { CreateToken } from "../../contextapi/Token";
import Allpost from "./BoxLikeComment";
import Imgvideo from "./Imgvideo";
import Selectpost from "./Selectpost";
import PostSkeleton from "../../PostSkeleton";

const PostTab = () => {
  const token = useContext(CreateToken);
  const [selectpost, setSelectPost] = useState();
  const [loading, setLoading] = useState(true);
  const [skeletoncount, setSkeletonCount] = useState(12);
  const [posts, setPosts] = useState([]);
  const postitem = async () => {
    try {
      const response = await fetch(
        `https://graph.instagram.com/v24.0/me/media?fields=id,biography,caption,media_type,media_url,thumbnail_url,permalink,timestamp,username,children{media_type,media_url},media_product_type,like_count,comments_count,profile_picture_url,followers_count,media_count,owner,shortcode,view_count&access_token=${token}`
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
    postitem();
  }, []);

  const nextprev = posts.indexOf(selectpost);
  const handlePrev = () => {
    if (nextprev > 0) setSelectPost(posts[nextprev - 1]);
  };
  const handleNext = () => {
    if (nextprev < posts.length - 1) setSelectPost(posts[nextprev + 1]);
  };

  return (
    <div>
      <Selectpost
        selectpost={selectpost}
        setSelectPost={setSelectPost}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
      <div className="grid grid-cols-4 gap-0.5 rounded-lg overflow-hidden">
        {loading ? (
          <PostSkeleton count={skeletoncount} />
        ) : (
          posts.map((item, index) => {
            return (
              <div
                key={index}
                className="h-84 flex-1 min-w-58 relative group cursor-pointer"
                onClick={() => setSelectPost(item)}
              >
                <Imgvideo
                  media_url={item.media_url}
                  media_type={item.media_type}
                />
                <Allpost like={item.like_count} comment={item.comments_count} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PostTab;

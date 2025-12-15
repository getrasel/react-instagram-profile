import { useState } from "react";
import PostButton from "./PostButton";
import PostTab from "./allpost/PostTab";
import Reels from "./reels/Reels";

const Post = () => {
  const [active, setActive] = useState("post");
  return (
    <div>
      <PostButton active={active} setActive={setActive} />
      <div>
        {active === "post" && (
          <div>
            <PostTab />
          </div>
        )}
        {active === "reels" && (
          <div>
            <Reels />
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;

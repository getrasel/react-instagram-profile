import { CgMenuBoxed } from "react-icons/cg";
import { PiVideo } from "react-icons/pi";
import { RiBookmarkLine } from "react-icons/ri";
import { LiaTagsSolid } from "react-icons/lia";

const PostButton = ({ active, setActive }) => {
  return (
    <div>
      <div className="flex justify-center gap-35 text-3xl text-white/80 pb-0.5">
        <button
          onClick={() => setActive("post")}
          className={`px-5 py-1 border-b-2 border-b-transparent ${
            active === "post" && "border-b-white"
          }`}
        >
          <CgMenuBoxed />
        </button>
        <button
          onClick={() => setActive("reels")}
          className={`px-5 py-1 border-b-2 border-b-transparent ${
            active === "reels" && "border-b-white"
          }`}
        >
          <PiVideo />
        </button>
      </div>
    </div>
  );
};

export default PostButton;

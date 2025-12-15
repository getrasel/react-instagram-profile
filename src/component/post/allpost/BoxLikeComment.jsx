import { RiHeartFill } from "react-icons/ri";
import { FaComments } from "react-icons/fa";

const Allpost = ({ like, comment }) => {
  return (
    <>
      <div className="absolute w-full h-full bg-black/0 top-0 left-0 group-hover:bg-black/60 duration-100"></div>
      <div className="absolute top-1/2 left-1/2 -translate-1/2 z-10 flex gap-8 opacity-0 group-hover:opacity-100 duration-100">
        <div className="flex gap-1 items-center text-2xl">
          <RiHeartFill />
          <p className="font-medium text-lg">{like}</p>
        </div>
        <div className="flex gap-2 items-center text-2xl">
          <FaComments />
          <p className="font-medium text-lg">{comment}</p>
        </div>
      </div>
    </>
  );
};

export default Allpost;

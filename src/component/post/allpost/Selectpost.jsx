import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";
import SinglePost from "../singlepost/SinglePost";

const Selectpost = ({ selectpost, setSelectPost, handlePrev, handleNext }) => {
  return (
    <div>
      {selectpost && (
        <div className="relative z-20">
          <button
            className="fixed left-10 top-1/2 -translate-y-1/2 text-2xl z-20"
            onClick={handlePrev}
          >
            <FaArrowCircleLeft className="text-white" />
          </button>
          <SinglePost singlepost={selectpost} onClose={() => setSelectPost()} />
          <button
            className="fixed right-10 top-1/2 -translate-y-1/2 text-2xl text-white z-20"
            onClick={handleNext}
          >
            <FaArrowCircleRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default Selectpost;

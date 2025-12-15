import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const PostSkeleton = ({ count }) => {
  const item = [];
  for (let i = 0; i < count; i++) {
    item.push(
      <Skeleton
        height={336}
        baseColor="#202020"
        highlightColor="#444"
      ></Skeleton>
    );
  }
  return <>{item}</>;
};

export default PostSkeleton;

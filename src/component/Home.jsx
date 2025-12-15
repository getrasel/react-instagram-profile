import Sidebar from "./sidebar/Sidebar";
import Profile from "./profile/Profile";
import Post from "./post/Post";

const Home = () => {
  return (
    <>
      <div className="relative">
        <div className="w-full flex">
          <Sidebar />
          <div className="w-full ml-60">
            <div className="w-248 mx-auto pb-18">
              <Profile />
              <Post />
            </div>
          </div>
        </div>
        {/* <SinglePost /> */}
      </div>
    </>
  );
};

export default Home;

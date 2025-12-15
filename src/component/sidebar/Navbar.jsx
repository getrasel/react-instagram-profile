import { NavLink } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { MdOutlineExplore } from "react-icons/md";
import { GoVideo } from "react-icons/go";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { FiPlus } from "react-icons/fi";
import { BiBarChartSquare } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { BsThreads } from "react-icons/bs";
import { FaBars } from "react-icons/fa6";

const navItem = [
  { to: "/link", label: "home", icon: <FiHome className="text-[26px]" /> },
  { to: "/link", label: "Search", icon: <IoSearch className="text-[26px]" /> },
  {
    to: "/link",
    label: "explore",
    icon: <MdOutlineExplore className="text-[26px]" />,
  },
  { to: "/link", label: "reels", icon: <GoVideo className="text-[26px]" /> },
  {
    to: "/link",
    label: "messages",
    icon: <IoPaperPlaneOutline className="text-[26px]" />,
  },
  {
    to: "/link",
    label: "notifications",
    icon: <FaRegHeart className="text-[26px]" />,
  },
  { to: "/link", label: "create", icon: <FiPlus className="text-[26px]" /> },
  {
    to: "/link",
    label: "dashboard",
    icon: <BiBarChartSquare className="text-[26px]" />,
  },
  { to: "/", label: "profile", icon: <CgProfile className="text-[26px]" /> },
  {
    to: "/link",
    label: "threads",
    icon: <BsThreads className="text-[26px]" />,
  },
  { to: "/link", label: "more", icon: <FaBars className="text-[26px]" /> },
];

function Navbar() {
  return (
    <div className="flex flex-col gap-1.5">
      {navItem.map((navlink, idx) => {
        return (
          <NavLink
            key={idx}
            to={navlink.to}
            className="flex gap-3.5 items-center text-[16px] block hover:bg-white/15 duration-300 py-3 px-3  rounded-lg capitalize"
          >
            {navlink.icon} <span>{navlink.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
}

export default Navbar;

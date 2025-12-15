import React from "react";
import { Logo } from "./Logo";
import Navbar from "./Navbar";

function Sidebar() {
  return (
    <div className="w-62 py-6 pl-3 fixed left-0">
      <Logo />
      <Navbar />
    </div>
  );
}

export default Sidebar;

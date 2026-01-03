import React from "react";
import { IoCheckmarkOutline } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { BsChatSquareTextFill } from "react-icons/bs";
import { IoCallSharp } from "react-icons/io5";
import { MdGroups } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";
import { motion } from "framer-motion";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoOpenOutline } from "react-icons/io5";
import file from "../../../public/test.jpg";
import { Link  , NavLink } from "react-router";

function SideMenu({ image }) {
  const [chats, setChats] = React.useState(Array(20).fill({}));
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinkStyles = ({ isActive }) => {
    return 'cursor-pointer flex flex-col items-center gap-1 font-bold ' + (isActive ? 'text-[#8744e1]' : 'text-white hover:text-[#8744e1]');
  }

  return (
    <div className="w-full sm:w-98 px-3 py-3 h-screen bg-black text-white overflow-y-auto  scrollbar-thumb-red-400 relative">

      {/* Profile Panel */}
      <motion.div
        className="bg-black absolute top-0 left-0 right-0 bottom-0"
        animate={
          isOpen
            ? { x: 0, opacity: 1, animationDuration: 1 }
            : { x: "-100%", opacity: 0 }
        }
      >
        <div className="flex justify-between">
          <div>
            <IoMdArrowRoundBack
              size={30}
              className="m-3 cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
            />
          </div>
          <div>
            <Link to="/profile">
              <IoOpenOutline size={30} className="m-3 cursor-pointer" />
            </Link>
          </div>
        </div>

        <div className="flex gap-3 flex-col">
          <div className="flex justify-center mx-auto relative w-80 h-80 border-4 border-white rounded-full hover:scale-95 transition-all ease-in-out duration-150 cursor-pointer overflow-hidden">
            <img
              src={file}
              alt="can't load the image"
              className=" rounded-full h-full w-full object-cover hover:bg-black"
            />
            <div className="absolute top-0 left-0 bottom-0 right-0 justify-center items-center uppercase text-white font-bold hidden">
              <h1>Edit</h1>
            </div>
          </div>
          <div>
            <h2 className="uppercase text-3xl font-bold text-center">
              Tarun Didwaniya
            </h2>
          </div>
          <div className="px-3">
            <p className="text-center text-gray-300">
              Full Stack Developer | React | Node.js | Vibe Enthusiast
            </p>
          </div>
        </div>
      </motion.div>

      {/* Search Menu */}
      <div className="items-center gap-6 flex">
        <div>
          {image ? (
            <img
              src={image}
              alt="profile"
              className="w-10 h-10 rounded-full object-cover cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
            />
          ) : (
            <CgProfile
              size={40}
              className="cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
            />
          )}
        </div>
        <div className="w-full">
          <input
            type="search"
            name="search"
            id="search"
            placeholder="Search..."
            className="bg-[#2c2c2c] outline-none px-2 py-1.5 rounded-xl focus:border-2 border-[#8774e1] w-full box-border"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="my-3 flex flex-col gap-2 h-1/2 overflow-auto scrollbar-thumb-gray-700 scrollbar-track-gray-900 scrollbar-thin">
        {chats.map(() => {
          return (
            <div className="flex gap-3 rounded-md py-2 px-2 hover:bg-[#2c2c2c] cursor-pointer items-center w-full">
              <div className="min-w-14 min-h-14 rounded-full bg-white"></div>
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-center w-full">
                  <h2 className="font-semibold text-white">Username</h2>
                  <div className="flex items-center gap-2">
                    <IoCheckmarkOutline size={16} className="text-[#8774e1]" />
                    <p className="text-sm text-gray-300">00:00</p>
                  </div>
                </div>
                <p className="text-sm text-gray-300">Last Message</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Control Menu */}
      <div className="border-t px-2 py-3 border-white flex flex-col-reverse gap-3">
        <div className="hidden sm:block">
          <p className="text-center text-xs text-gray-500 pt-2">© 2024 Vibe</p>
        </div>
        <div className="cursor-pointer hover:bg-[#2c2c2c] px-3 py-2 rounded-md sm:not-last:flex items-center gap-3 w-full font-bold uppercase hidden text-red-600">
          <CiLogout size={20} className="cursor-pointer" />
          <span>Logout</span>
        </div>
        <div className="cursor-pointer hover:bg-[#2c2c2c] px-3 py-2 rounded-md sm:flex items-center gap-3 w-full font-bold uppercase hidden">
          <IoSettingsSharp size={20} className="cursor-pointer" />
          <span>Setting</span>
        </div>
        <div>
          {/* cursor-pointer flex flex-col items-center gap-1 text-[#8744e1] hover:text-[#8744e1] font-bold */}
          <div className="flex justify-between px-3">
            <NavLink to={''} className={navLinkStyles}>
              <BsChatSquareTextFill size={20} />
              <span>Chats</span>
            </NavLink>
            <NavLink to={'calls'} className={navLinkStyles}>
              <IoCallSharp size={20} />
              <span>Calls</span>
            </NavLink>
            <NavLink to={'/groups'} className={navLinkStyles}>
                <MdGroups size={20} />
                <span>Groups</span>
            </NavLink>
            <NavLink className={navLinkStyles}>
              <FaRegUser size={20} />
              <span>Profile</span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideMenu;

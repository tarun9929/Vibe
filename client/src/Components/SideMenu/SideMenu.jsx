import React from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCheckmarkOutline } from "react-icons/io5";

function SideMenu() {
  const [chats, setChats] = React.useState(Array(1).fill({}));
  return (
    <div className="w-80 px-3 py-3 h-screen bg-[#212121] text-white overflow-y-auto">
      <div className="flex items-center gap-6">
        <AiOutlineMenu
          size={30}
          className="cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        />
        <div>
          <input
            type="search"
            name="search"
            id="search"
            placeholder="Search..."
            className="bg-[#2c2c2c] outline-none px-2 py-2 rounded-xl focus:border-2 border-[#8774e1]"
          />
        </div>
      </div>
      <div className="my-3 flex flex-col gap-2">
        {chats.map(() => {
          return (
            <div className="flex gap-3 rounded-md py-2 px-2 hover:bg-[#2c2c2c] cursor-pointer items-center w-full">
              <div className="w-16 h-12 rounded-full bg-white"></div>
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
    </div>
  );
}

export default SideMenu;

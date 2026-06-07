import { useState } from "react";

import {
  FaBars,
  FaYoutube,
  FaSearch,
  FaMicrophone,
  FaPlus,
  FaBell,
  FaUserCircle,
  FaGoogle,
 
  FaLanguage,
  FaKeyboard,
  FaMoon,
  FaUserLock,
  FaAngleRight,
} from "react-icons/fa";

import {
  FaArrowRightFromBracket,
  FaLocationDot,
  FaImagePortrait,
  FaCircleQuestion,
  FaGear,
FaSackDollar
} from "react-icons/fa6";

const Navbar = ({ showSidebar, setShowSidebar }) => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="flex items-center justify-between bg-white px-4 py-3 shadow-md sticky top-0 z-50">      

      <div className="flex items-center gap-4">
        <FaBars className="text-xl cursor-pointer"
        onClick={() => setShowSidebar(!showSidebar)} />

        <div className="flex items-center gap-1 cursor-pointer">
          <FaYoutube className="text-red-600 text-3xl" />
          <span className="font-semibold text-xl">YouTube</span>
          <sup className="text-xs text-gray-500">IN</sup>
        </div>
      </div>


      <div className="flex items-center w-[45%]">

        <div className="flex flex-1 border border-gray-300 rounded-full overflow-hidden">
          <input type="text" placeholder="Search" className="w-full px-4 py-2 outline-none"/>

          <button className="px-6 bg-gray-100 border-l border-gray-300 hover:bg-gray-200">
            <FaSearch />
          </button>
        </div>

        <button className="ml-4 p-3 rounded-full bg-gray-100 hover:bg-gray-200">
          <FaMicrophone />
        </button>
      </div>
      <div className="flex items-center gap-5 relative">

        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200">
          <FaPlus />
          <span>Create</span>
        </button>

        <FaBell className="text-xl cursor-pointer" />

        <div onClick={() => setShowProfile(!showProfile)} className="cursor-pointer"> 
          <FaUserCircle className="text-3xl" />
        </div>
        {showProfile && (
          <div className="absolute top-14 right-0 w-80 bg-white shadow-2xl rounded-xl p-4 z-50">

            <div className="flex gap-3 items-start">
              <FaUserCircle className="text-5xl text-gray-600" />

              <div>
                <p className="font-semibold">Navya</p>

                <p className="text-sm text-gray-500">
                  navya@gmail.com
                </p>

                <a href="/" className="text-blue-600 text-sm">
                  Create a Channel
                </a>
              </div>
            </div>

            <hr className="my-3" />

            <ul className="space-y-3 text-sm">

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaGoogle />
                Google
              </li>

              <li className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaUserCircle />
                  Switch Account
                </div>

                <FaAngleRight />
              </li>

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaArrowRightFromBracket />
                Sign Out
              </li>

              <hr />

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaYoutube />
                YouTube Studio
              </li>

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaSackDollar />
                Purchase and Membership
              </li>

              <hr />

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaImagePortrait />
                Your data in YouTube
              </li>

              <li className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaMoon />
                  Appearance: Device Theme
                </div>

                <FaAngleRight />
              </li>

              <li className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaLanguage />
                  Language: English
                </div>

                <FaAngleRight />
              </li>

              <li className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaUserLock />
                  Restricted Mode: Off
                </div>

                <FaAngleRight />
              </li>

              <li className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaLocationDot />
                  Location: India
                </div>

                <FaAngleRight />
              </li>

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaKeyboard />
                Keyboard Shortcuts
              </li>

              <hr />

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaGear />
                Settings
              </li>

              <hr />

              <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
                <FaCircleQuestion />
                Help
              </li>

            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
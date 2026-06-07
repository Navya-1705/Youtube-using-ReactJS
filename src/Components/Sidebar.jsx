import {
  FaHouse,
  FaVideo,
  FaYoutube,
  FaUser,
  FaList,
  FaClock,
  FaThumbsUp,
  FaFire,
  FaMusic,
  FaNewspaper,
  FaHeadset,
  FaGear,
  FaFlag,
  FaCircleQuestion,
  FaCircleInfo,
} from "react-icons/fa6";

import { FaHistory, FaShoppingCart } from "react-icons/fa";

const Sidebar = ({ showSidebar }) => {

  return (

    <aside className={`h-screen bg-white shadow-md transition-all duration-300  position-fixed ${ showSidebar ? "w-60" : "w-20" }`}>

      <ul className="mt-3 space-y-2">

        <li className={`flex items-center ${ showSidebar ? "gap-4 px-4" : "justify-center" } py-3 hover:bg-gray-100 cursor-pointer rounded-lg`} >
          <FaHouse />
          {showSidebar && <span>Home</span>}
        </li>

        <li className={`flex items-center ${ showSidebar ? "gap-4 px-4" : "justify-center" } py-3 hover:bg-gray-100 cursor-pointer rounded-lg`} >
          <FaVideo />
          {showSidebar && <span>Shorts</span>}
        </li>

        <li
          className={`flex items-center ${
            showSidebar ? "gap-4 px-4" : "justify-center"
          } py-3 hover:bg-gray-100 cursor-pointer rounded-lg`}
        >
          <FaYoutube />
          {showSidebar && <span>Subscriptions</span>}
        </li>

        <li
          className={`flex items-center ${
            showSidebar ? "gap-4 px-4" : "justify-center"
          } py-3 hover:bg-gray-100 cursor-pointer rounded-lg`}
        >
          <FaUser />
          {showSidebar && <span>You</span>}
        </li>

      </ul>

      {showSidebar && (
        <div>
          <hr className="my-4" />

          <h2 className="font-bold px-4 mb-2">
            You
          </h2>

          <ul className="space-y-2">

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaHistory />
              <span>History</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaList />
              <span>Playlist</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaClock />
              <span>Watch Later</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaThumbsUp />
              <span>Liked Videos</span>
            </li>

          </ul>

          <hr className="my-4" />

          <h2 className="font-bold px-4 mb-2">
            Explore
          </h2>

          <ul className="space-y-2">

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaFire />
              <span>Trending</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaShoppingCart />
              <span>Shopping</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaMusic />
              <span>Music</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaNewspaper />
              <span>News</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaHeadset />
              <span>Live</span>
            </li>

          </ul>

          <hr className="my-4" />

          <ul className="space-y-2">

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaGear />
              <span>Settings</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaFlag />
              <span>Report History</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaCircleQuestion />
              <span>Help</span>
            </li>

            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer">
              <FaCircleInfo />
              <span>Send Feedback</span>
            </li>

          </ul>
        </div>
      )}

    </aside>
  );
};

export default Sidebar;
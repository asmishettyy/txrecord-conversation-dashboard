import {
  FaHome,
  FaComments,
  FaClipboardList,
  FaChartLine,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-14 bg-white shadow flex flex-col items-center py-8 gap-10">

      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl">
        <FaHome />
      </div>

      <FaComments className="text-2xl text-gray-400 cursor-pointer hover:text-blue-500" />

      <FaClipboardList className="text-2xl text-gray-400 cursor-pointer hover:text-blue-500" />

      <FaChartLine className="text-2xl text-gray-400 cursor-pointer hover:text-blue-500" />

      <FaCog className="text-2xl text-gray-400 cursor-pointer hover:text-blue-500" />

    </div>
  );
}

export default Sidebar;
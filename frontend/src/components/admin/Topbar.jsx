import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import {
  FaBars,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

const Topbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="h-20 bg-[#222B31] border-b border-[#55666E] flex items-center justify-between px-8 sticky top-0 z-50">

      {/* Left */}
      <div className="flex items-center gap-4">
        <button className="text-white text-2xl lg:hidden">
          <FaBars />
        </button>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Admin Dashboard
          </h2>

          <p className="text-sm text-gray-400">
            Welcome back 👋
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="relative">
          <FaBell
            size={20}
            className="text-gray-300 hover:text-[#E22227] duration-300"
          />

          <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-[#E22227] text-xs text-white flex items-center justify-center">
            3
          </span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-[#55666E] flex items-center justify-center border-2 border-[#E22227]">
            <FaUserCircle className="text-white text-2xl" />
          </div>

          <div>
            <p className="text-white font-semibold">
              {user?.username}
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-[#E22227] hover:bg-[#C7080C] px-4 py-2 rounded-lg text-white font-semibold duration-300"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>
    </header>
  );
};

export default Topbar;
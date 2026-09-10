
import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaClipboardList,
  FaTags,
  FaUserShield,
  FaCog,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [collapse, setCollapse] = useState(false);

  const menus = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/admin/dashboard",
    },

    {
      name: "Products",
      icon: <FaBoxOpen />,
      path: "/admin/products",
    },

    {
      name: "Orders",
      icon: <FaClipboardList />,
      path: "/admin/orders",
    },

    {
      name: "Coupons",
      icon: <FaTags />,
      path: "/admin/coupons",
    },

    {
      name: "Profile",
      icon: <FaUserShield />,
      path: "/admin/profile",
    },

    {
      name: "Settings",
      icon: <FaCog />,
      path: "/admin/settings",
    },
  ];

  return (
    <aside
      className={`
      sticky
      top-0
      h-screen
      bg-[#222B31]
      text-white
      shadow-2xl
      duration-300
      ${
        collapse
          ? "w-24"
          : "w-72"
      }
      `}
    >
      {/* Logo */}

      <div className="h-20 flex items-center justify-between px-6 border-b border-[#55666E]">

        {!collapse && (
          <div>

            <h1 className="text-2xl font-black tracking-[4px] text-[#E22227]">
              AVYRO
            </h1>

            <p className="text-xs text-gray-400">
              ADMIN PANEL
            </p>

          </div>
        )}

        <button
          onClick={() => setCollapse(!collapse)}
          className="
          w-10
          h-10
          rounded-full
          bg-[#E22227]
          flex
          items-center
          justify-center
          hover:bg-[#C7080C]
          duration-300
          "
        >
          {collapse ? (
            <FaChevronRight />
          ) : (
            <FaChevronLeft />
          )}
        </button>
      </div>

      {/* Navigation */}

      <div className="mt-8 px-4 space-y-2">

        {menus.map((menu) => (

          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `
              flex
              items-center
              gap-4
              px-5
              py-4
              rounded-2xl
              duration-300
              group

              ${
                isActive
                  ? "bg-[#E22227] shadow-lg"
                  : "hover:bg-[#55666E]"
              }
              `
            }
          >
            <span className="text-xl">
              {menu.icon}
            </span>

            {!collapse && (
              <span className="font-semibold tracking-wide">
                {menu.name}
              </span>
            )}
          </NavLink>

        ))}

      </div>

      {/* Bottom */}

      {!collapse && (

        <div className="absolute bottom-8 left-6 right-6">

          <div
            className="
            bg-[#440101]
            rounded-3xl
            p-5
            text-center
            "
          >

            <h2 className="font-bold">
              Premium Admin
            </h2>

            <p className="text-xs text-gray-300 mt-2">
              Manage Products, Orders &
              Revenue Easily
            </p>

          </div>

        </div>

      )}
    </aside>
  );
};

export default Sidebar;
import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../../context/AdminContext";
import { FaUserShield, FaEnvelope, FaCalendarAlt } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";

import ChangeProfile from "./ChangeProfile";
import ChangePassword from "./ChangePassword";
import Loader from "../../../components/Loader";

const Profile = () => {
  const {
    admin,
    updateProfile,
    changePassword,
    loading,
  } = useContext(AdminContext);

  const [mode, setMode] = useState(null);

  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    if (admin) {
      setProfileData({
        username: admin.username,
        email: admin.email,
      });
    }
  }, [admin]);

  if (loading) {
    return<Loader/>
  }

  if (!admin) {
    return<Loader/>
  }

  const initials = admin.username
    ?.split(" ")
    .map((x) => x[0])
    .join("")
    .toUpperCase();

  return (
    <div className="p-8 bg-[#F7F7F7] min-h-screen">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}

        <div className="bg-[#222B31] px-8 py-6 flex items-center gap-5">

          <div className="w-20 h-20 rounded-full bg-[#E22227] flex items-center justify-center text-white text-3xl font-bold">
            {initials}
          </div>

          <div>

            <h1 className="text-3xl font-bold text-white">
              {admin.username}
            </h1>

            <p className="text-gray-300">
              Administrator Account
            </p>

          </div>

        </div>

        {/* Details */}

        <div className="grid md:grid-cols-2 gap-6 p-8">

          <div className="border rounded-xl p-5">

            <div className="flex items-center gap-3 mb-4">
              <FaUserShield className="text-[#E22227]" />
              <span className="font-semibold">
                Username
              </span>
            </div>

            <p className="text-lg font-bold">
              {admin.username}
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <div className="flex items-center gap-3 mb-4">
              <FaEnvelope className="text-[#E22227]" />
              <span className="font-semibold">
                Email
              </span>
            </div>

            <p className="text-lg font-bold">
              {admin.email}
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <div className="flex items-center gap-3 mb-4">
              <MdAdminPanelSettings className="text-[#E22227]" />
              <span className="font-semibold">
                Role
              </span>
            </div>

            <p className="text-lg font-bold capitalize">
              {admin.role}
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <div className="flex items-center gap-3 mb-4">
              <FaCalendarAlt className="text-[#E22227]" />
              <span className="font-semibold">
                Joined
              </span>
            </div>

            <p className="text-lg font-bold">
              {new Date(admin.createdAt).toLocaleDateString()}
            </p>

          </div>

        </div>

        {/* Buttons */}

        <div className="px-8 pb-8 flex gap-5">

          <button
            onClick={() => setMode("profile")}
            className="bg-[#E22227] hover:bg-[#C7080C] text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Edit Profile
          </button>

          <button
            onClick={() => setMode("password")}
            className="border border-[#E22227] text-[#E22227] hover:bg-[#E22227] hover:text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Change Password
          </button>

        </div>

      </div>

      {/* Forms */}

      {mode === "profile" && (
        <ChangeProfile
          profileData={profileData}
          setProfileData={setProfileData}
          updateProfile={updateProfile}
          setMode={setMode}
        />
      )}

      {mode === "password" && (
        <ChangePassword
          passwordData={passwordData}
          setPasswordData={setPasswordData}
          changePassword={changePassword}
          setMode={setMode}
        />
      )}

    </div>
  );
};

export default Profile;
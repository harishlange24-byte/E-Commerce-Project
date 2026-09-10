import React, { useState } from "react";
import { FaUserEdit } from "react-icons/fa";
import { toast } from "react-toastify";

const ChangeProfile = ({
  profileData,
  setProfileData,
  updateProfile,
  setMode,
}) => {
  const [loading, setLoading] = useState(false);

  const profileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const updateHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await updateProfile(profileData);

      if (res) {
        toast.success(res.data.message);
        setMode(null);
      }
    } catch (err) {
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl">

        {/* Header */}

        <div className="bg-[#222B31] rounded-t-2xl px-6 py-5 flex items-center gap-3">

          <FaUserEdit className="text-[#E22227] text-2xl" />

          <h2 className="text-white text-2xl font-bold">
            Update Profile
          </h2>

        </div>

        {/* Form */}

        <form
          onSubmit={updateHandler}
          className="p-6 space-y-5"
        >

          <div>

            <label className="font-semibold">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={profileData.username}
              onChange={profileChange}
              placeholder="Enter Username"
              required
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={profileChange}
              placeholder="Enter Email"
              required
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
            />

          </div>

          <div className="flex justify-end gap-4 pt-3">

            <button
              type="button"
              onClick={() => setMode(null)}
              className="border px-5 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#E22227] hover:bg-[#C7080C] text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ChangeProfile;
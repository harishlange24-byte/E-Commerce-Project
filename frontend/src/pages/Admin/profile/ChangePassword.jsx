import React from "react";
import { FaLock } from "react-icons/fa";
import { toast } from "react-toastify";

const ChangePassword = ({
  passwordData,
  setPasswordData,
  changePassword,
  setMode,
}) => {
  const passwordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const passwordHandler = async (e) => {
    e.preventDefault();
try{
    const res = await changePassword(passwordData);

    if (res) {
      toast.success(res.data.message);

      setMode(null);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
      });
    }
}catch(err){
    console.log(err.response?.data)
    toast.error(err.response?.data?.message)
}
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl">

        {/* Header */}

        <div className="bg-[#222B31] rounded-t-2xl px-6 py-5 flex items-center gap-3">

          <FaLock className="text-[#E22227] text-2xl" />

          <h2 className="text-white text-2xl font-bold">
            Change Password
          </h2>

        </div>

        {/* Form */}

        <form
          onSubmit={passwordHandler}
          className="p-6 space-y-5"
        >

          <div>

            <label className="font-semibold">
              Current Password
            </label>

            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={passwordChange}
              placeholder="Enter Current Password"
              required
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={passwordChange}
              placeholder="Enter New Password"
              required
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
            />

          </div>

          <div className="flex justify-end gap-4 pt-3">

            <button
              type="button"
              onClick={() => setMode(null)}
              className="border px-5 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#E22227] hover:bg-[#C7080C] text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Update Password
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ChangePassword;
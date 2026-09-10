import React, { useState } from "react";
import * as UploadService from "../../../services/upload.service";
import { FaCloudUploadAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { data } from "react-router";

const UploadForm = ({
  image,
  setImage,
  setImageFileId,
  setUploaded,
}) => {
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.warning("Please select an image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", image);

      const res = await UploadService.uploadImage(formData);

      setImage(res.data.url);
      setImageFileId(res.data.fileId);
      setUploaded(true);

    } catch (err) {
      toast.error(err.response?.data?.message)
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="space-y-8"
    >
      <label
        htmlFor="image"
        className="cursor-pointer block"
      >
        <div className="border-2 border-dashed border-[#55666E] rounded-2xl p-10 bg-[#222B31] hover:border-[#E22227] transition-all duration-300">

          <div className="flex flex-col items-center">

            <FaCloudUploadAlt
              className="text-6xl text-[#E22227]"
            />

            <h2 className="text-white text-xl font-bold mt-5">
              Upload Product Image
            </h2>

            <p className="text-gray-400 mt-2">
              Click here to choose image
            </p>

            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt=""
                className="mt-8 h-60 rounded-xl object-cover border border-[#55666E]"
              />
            )}

          </div>

        </div>

        <input
          id="image"
          type="file"
          hidden
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#E22227] hover:bg-[#C7080C] py-4 rounded-xl text-white font-bold text-lg duration-300 disabled:opacity-60"
      >
        {loading ? "Uploading..." : "Upload Image"}
      </button>

    </form>
  );
};

export default UploadForm;
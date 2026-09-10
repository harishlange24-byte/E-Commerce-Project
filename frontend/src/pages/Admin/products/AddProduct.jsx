import React, { useContext, useState } from "react";
import { AdminProductContext } from "../../../context/AdminProductContext";
import UploadForm from "./UploadForm";
import ProductForm from "./ProductForm";
import { FaCloudUploadAlt, FaBoxOpen } from "react-icons/fa";

const AddProduct = () => {
  const [image, setImage] = useState("");
  const [imageFileId, setImageFileId] = useState("");
  const [uploaded, setUploaded] = useState(false);

  const { addProduct } = useContext(AdminProductContext);

  return (
    <div className="space-y-8">

      {/* Heading */}

      <div>

        <h1 className="text-3xl font-bold text-white">
          Add New Product
        </h1>

        <p className="text-gray-400 mt-2">
          Create a new premium product for your store.
        </p>

      </div>

      {/* Card */}

      <div className="bg-[#2B353D] rounded-2xl shadow-xl border border-[#3B454D] p-8">

        {!uploaded ? (

          <>

            <div className="flex items-center gap-3 mb-8">

              <div className="w-14 h-14 rounded-xl bg-[#E22227] flex items-center justify-center text-white text-2xl">
                <FaCloudUploadAlt />
              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Upload Product Image
                </h2>

                <p className="text-gray-400 text-sm">
                  Upload a high quality image first.
                </p>

              </div>

            </div>

            <UploadForm
              image={image}
              setImage={setImage}
              imageFileId={imageFileId}
              setImageFileId={setImageFileId}
              setUploaded={setUploaded}
            />

          </>

        ) : (

          <>

            <div className="flex items-center gap-3 mb-8">

              <div className="w-14 h-14 rounded-xl bg-[#E22227] flex items-center justify-center text-white text-2xl">
                <FaBoxOpen />
              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Product Information
                </h2>

                <p className="text-gray-400 text-sm">
                  Fill all required product details.
                </p>

              </div>

            </div>

            <ProductForm
              image={image}
              imageFileId={imageFileId}
            />

          </>

        )}

      </div>

    </div>
  );
};

export default AddProduct;
import { useContext, useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaTrash } from "react-icons/fa";
import { AddressContext } from "../context/AddressContext";
import ConfirmModal from "./ConfirmModal";
import { toast } from "react-toastify";

const AddressCard = ({ address }) => {
  const { deleteAddress } = useContext(AddressContext);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const deleteHandle = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteAddress(address._id);
      toast.success("Address deleted successfully!");
      setShowDeleteModal(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete address");
    }
  };

  return (
    <>
      <article className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100 p-6 transition hover:-translate-y-1">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div>
              <h2 className="text-xl font-black">
                {address?.fullName}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-gray-500">
                <FaPhoneAlt className="text-sm text-[#E22227]" />
                <span>{address?.phone}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 text-lg text-[#E22227]" />

              <div className="text-[15px] leading-7 text-gray-500">
                <p>{address?.addressLine1}</p>

                {address?.addressLine2 && (
                  <p>{address?.addressLine2}</p>
                )}

                <p>
                  {address?.city}, {address?.state}
                </p>

                <p>
                  {address?.country} - {address?.pincode}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={deleteHandle}
            className="px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition duration-300 flex items-center gap-2"
          >
            <FaTrash />
            Delete
          </button>
        </div>
      </article>

      <ConfirmModal
        open={showDeleteModal}
        title="Delete Address"
        message="Are you sure you want to delete this address? This action cannot be undone."
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
      />
    </>
  );
};

export default AddressCard;

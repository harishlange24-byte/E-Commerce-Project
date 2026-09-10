import { FaTrash, FaTimes } from "react-icons/fa";

const ConfirmModal = ({
  open,
  title = "Delete Confirmation",
  message = "Are you sure you want to delete?",
  onConfirm,
  onCancel,
  confirmText = "Delete",
  confirmVariant = "danger",
}) => {
  if (!open) return null;

  const confirmBtnBase =
    "px-5 py-2.5 rounded-full font-semibold transition-all duration-200 flex items-center gap-2";
  const confirmBtnClass =
    confirmVariant === "danger"
      ? `${confirmBtnBase} bg-red-600 text-white hover:bg-red-700`
      : `${confirmBtnBase} bg-[#E22227] text-white hover:bg-[#C7080C]`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-black text-[#222B31]">{title}</h2>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700 transition"
            aria-label="Close"
          >
            <FaTimes size={18} />
          </button>
        </div>

        <p className="mt-4 text-gray-600 leading-relaxed">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition-all duration-200"
          >
            Cancel
          </button>

          <button onClick={onConfirm} className={confirmBtnClass}>
            {confirmVariant === "danger" && <FaTrash size={14} />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

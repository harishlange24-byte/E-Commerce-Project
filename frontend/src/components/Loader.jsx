import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="rounded-xl bg-white p-6 shadow-xl">
        <ClipLoader color="#E22227" size={55} />
      </div>
    </div>
  );
};

export default Loader;
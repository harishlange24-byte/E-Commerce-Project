import { useContext } from "react";
import AddressCard from "../components/AddressCard";
import AddressForm from "../components/AddressForm";
import { AddressContext } from "../context/AddressContext";
import { FaMapMarkerAlt, FaPlus } from "react-icons/fa";
import Loader from "../components/Loader";

const Address = () => {
  const { address, loading } = useContext(AddressContext);

  if (loading) {
    return <Loader />;
  }

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <section className="mb-8 flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#E22227]">
              Delivery Details
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#222B31] mt-1 mt-2 flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#E22227]" />
              Manage Address
            </h1>

            <p className="text-gray-500 mt-3">
              {address?.length || 0} Saved Address
              {address?.length !== 1 ? "es" : ""}
            </p>
          </div>

          <div className="rounded-full bg-[#E22227]/10 text-[#E22227] px-4 py-2 text-sm font-semibold flex items-center gap-2">
            <FaPlus size={14} />
            Add new address using the form
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <section className="space-y-4">
            {(address ?? []).length > 0 ? (
              (address ?? []).map((item) => (
                <AddressCard key={item._id} address={item} />
              ))
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100 flex flex-col items-center justify-center gap-4 py-20 text-center">
                <FaMapMarkerAlt className="text-5xl text-[#E22227] opacity-40" />
                <h2 className="text-2xl font-black text-[#222B31]">
                  No Address Found
                </h2>
                <p className="text-gray-500">
                  Add your first delivery address using the form on the right.
                </p>
              </div>
            )}
          </section>

          <aside>
            <AddressForm />
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Address;

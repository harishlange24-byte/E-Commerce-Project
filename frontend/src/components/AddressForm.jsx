import { useContext, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaUser,
  FaPhoneAlt,
  FaCity,
  FaGlobeAsia,
  FaLocationArrow,
} from "react-icons/fa";
import { AddressContext } from "../context/AddressContext";
import { toast } from "react-toastify";

const initialForm = {
  fullName: "",
  phone: "",
  city: "",
  state: "",
  country: "",
  pincode: "",
  addressLine1: "",
};

const AddressForm = () => {
  const { addAddress } = useContext(AddressContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await addAddress(form);
      setForm(initialForm);

      if (searchParams.get("from") === "checkout") {
        navigate("/checkout", { replace: true });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="bg-white rounded-[30px] shadow-xl sticky top-24 p-6 border border-gray-100">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-[#E22227]">
          New Address
        </p>
        <h2 className="mt-2 text-3xl font-black text-[#222B31]">
          Add Delivery Address
        </h2>
      </div>

      <form onSubmit={submitHandler} className="space-y-5">
        <div className="relative">
          <FaUser className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={changeHandler}
            required
            className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none focus:border-[#E22227]"
          />
        </div>

        <div className="relative">
          <FaPhoneAlt className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={changeHandler}
            required
            className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none focus:border-[#E22227]"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <FaCity className="absolute left-4 top-4 text-gray-400" />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={changeHandler}
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none focus:border-[#E22227]"
            />
          </div>

          <div className="relative">
            <FaLocationArrow className="absolute left-4 top-4 text-gray-400" />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={form.state}
              onChange={changeHandler}
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none focus:border-[#E22227]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <FaGlobeAsia className="absolute left-4 top-4 text-gray-400" />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={changeHandler}
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none focus:border-[#E22227]"
            />
          </div>
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={changeHandler}
            required
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#E22227]"
          />
        </div>

        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-4 text-gray-400" />
          <textarea
            rows={4}
            name="addressLine1"
            placeholder="Complete Address"
            value={form.addressLine1}
            onChange={changeHandler}
            required
            className="w-full rounded-xl border pl-12 pr-4 py-3 resize-none outline-none focus:border-[#E22227]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#E22227] py-3 font-bold text-white hover:bg-[#C7080C] transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Saving Address…" : "Save Address"}
        </button>
      </form>
    </section>
  );
};

export default AddressForm;

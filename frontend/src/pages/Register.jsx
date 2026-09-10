import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
} from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await register(form);

      toast.success("Register Successful");

      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message)
      console.log(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell flex min-h-[85vh] items-center justify-center">

      <section className="surface-card w-full max-w-md p-8">

        <div className="mb-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <FaUserPlus className="text-3xl text-[#E22227]" />
          </div>

          <h1 className="mt-5 text-4xl font-black">
            Create Account
          </h1>

          <p className="mt-2 text-[var(--color-muted)]">
            Join us and start shopping today.
          </p>

        </div>

        <form
          onSubmit={submitHandler}
          className="space-y-5"
        >

          <div className="relative">

            <FaUser className="absolute left-4 top-4 text-gray-400" />

            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value,
                })
              }
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none transition focus:border-[#E22227]"
            />

          </div>

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none transition focus:border-[#E22227]"
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none transition focus:border-[#E22227]"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#E22227] py-3 font-bold text-white transition hover:bg-[#c51217]"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-[var(--color-muted)]">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-bold text-[#E22227] hover:underline"
          >
            Login
          </Link>

        </p>

      </section>
      

    </main>
  );
};

export default Register;
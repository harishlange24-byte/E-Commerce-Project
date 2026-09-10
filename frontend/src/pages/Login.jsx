import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEnvelope,
  FaLock,
  FaSignInAlt,
} from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await login(form);
toast.success("Login Successful");

      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
        toast.error(err.response?.data?.message)
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell flex min-h-[85vh] items-center justify-center">
      <section className="surface-card w-full max-w-md p-8">

        <div className="mb-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <FaSignInAlt className="text-3xl text-[#E22227]" />
          </div>

          <h1 className="mt-5 text-4xl font-black">
            Welcome Back
          </h1>

          <p className="mt-2 text-[var(--color-muted)]">
            Login to continue shopping.
          </p>

        </div>

        <form
          onSubmit={submitHandler}
          className="space-y-5"
        >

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

          <div className="flex justify-end">

            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-[#E22227] hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#E22227] py-3 font-bold text-white transition hover:bg-[#c51217]"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-[var(--color-muted)]">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-bold text-[#E22227] hover:underline"
          >
            Create Account
          </Link>

        </p>

      </section>
    </main>
  );
};

export default Login;
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaLock, FaKey } from "react-icons/fa";
import { resetPassword } from "../services/password.service";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();

  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.warning("Password do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await resetPassword(token, password);

      toast.success(res.data.message);

      navigate("/login");
    } catch (err) {
      console.log(err.response?.data || err);
      toast.error(err.response?.data?.message);;
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell flex min-h-[85vh] items-center justify-center">

      <section className="surface-card w-full max-w-md p-8">

        <div className="mb-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <FaKey className="text-3xl text-[#E22227]" />
          </div>

          <h1 className="mt-5 text-4xl font-black">
            Reset Password
          </h1>

          <p className="mt-2 text-[var(--color-muted)]">
            Enter your new password below.
          </p>

        </div>

        <form
          onSubmit={passwordHandler}
          className="space-y-5"
        >

          <div className="relative">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none transition focus:border-[#E22227]"
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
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
            {loading
              ? "Resetting Password..."
              : "Reset Password"}
          </button>

        </form>

      </section>

    </main>
  );
};

export default ResetPassword;
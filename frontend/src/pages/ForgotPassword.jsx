import { useState } from "react";
import { FaEnvelope, FaKey } from "react-icons/fa";
import { forgotPassword } from "../services/password.service";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const emailHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await forgotPassword(email);

      toast.success(res.data.message);

      setEmail("");
    } catch (err) {
      console.log(err.response?.data || err);
      toast.error(err.response?.data?.message);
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
            Forgot Password
          </h1>

          <p className="mt-2 text-[var(--color-muted)]">
            Enter your registered email address.
            We'll send you a password reset link.
          </p>

        </div>

        <form
          onSubmit={emailHandler}
          className="space-y-5"
        >

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border pl-12 pr-4 py-3 outline-none transition focus:border-[#E22227]"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#E22227] py-3 font-bold text-white transition hover:bg-[#c51217]"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>

      </section>

    </main>
  );
};

export default ForgotPassword;
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";

const NotFound = () => {
  return (
    <main className="page-shell flex min-h-[80vh] items-center justify-center">
      <section className="surface-card w-full max-w-xl p-10 text-center">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
          <FaExclamationTriangle className="text-5xl text-[#E22227]" />
        </div>

        <h1 className="mt-8 text-7xl font-black text-[#E22227]">
          404
        </h1>

        <h2 className="mt-3 text-3xl font-bold">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-[var(--color-muted)] leading-7">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className="mt-8 inline-block">
          <button className="flex items-center gap-2">
            <FaHome />
            Back To Home
          </button>
        </Link>

      </section>
    </main>
  );
};

export default NotFound;
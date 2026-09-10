import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#11181D] text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <h1 className="text-4xl font-black tracking-[4px] text-[#E22227]">
              AVYRO
            </h1>

            <p className="mt-6 text-gray-400 leading-8">
              Premium clothing brand crafted for people who love elegance,
              confidence and timeless fashion.
            </p>

            <div className="flex gap-4 mt-8">

              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
                (Icon, index) => (
                  <div
                    key={index}
                    className="w-11 h-11 rounded-full bg-[#222B31] flex items-center justify-center cursor-pointer hover:bg-[#E22227] transition duration-300"
                  >
                    <Icon />
                  </div>
                )
              )}

            </div>

          </div>

          {/* Shop */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Shop
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <Link className="hover:text-[#E22227]">
                  T-Shirts
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  Sweatshirts
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  Hoodies
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  New Arrivals
                </Link>
              </li>

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <Link className="hover:text-[#E22227]">
                  About Us
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  Contact
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#E22227]">
                  Terms & Conditions
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-gray-400">

              <p>📍 Nagpur, Maharashtra</p>

              <p>📞 +91 9876543210</p>

              <p>✉ support@avyro.com</p>

            </div>

          </div>

        </div>

        <div className="border-t border-[#2B353C] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} AVYRO. All Rights Reserved.
          </p>

          <p className="text-gray-500 mt-4 md:mt-0">
            Designed & Developed by Harish Lange ❤️
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
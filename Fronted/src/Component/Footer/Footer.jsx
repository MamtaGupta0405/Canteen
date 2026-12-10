import React from "react";
import {
  FaUtensils,
  FaHome,
  FaInfoCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaClock,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 p-3 rounded-xl">
                <FaUtensils size={23} className="text-white" />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Campus<span className="text-orange-500">Bite</span>
              </h2>
            </div>

            <p className="text-sm leading-7 text-gray-400">
              Fresh, delicious and affordable food for every student. Order your
              favourite meals and enjoy hassle-free campus dining.
            </p>

            <div className="flex gap-4 mt-5 text-xl">
              <a href="#" className="hover:text-orange-500 transition">
                <FaInstagram />
              </a>

              <a href="#" className="hover:text-orange-500 transition">
                <FaFacebook />
              </a>

              <a href="#" className="hover:text-orange-500 transition">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-orange-500 flex items-center gap-2 transition"
                >
                  <FaHome /> Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-orange-500 flex items-center gap-2 transition"
                >
                  <FaInfoCircle /> About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-orange-500 flex items-center gap-2 transition"
                >
                  <FaPhoneAlt /> Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/product"
                  className="hover:text-orange-500 flex items-center gap-2 transition"
                >
                  <FaUtensils /> Our Menu
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Food Categories
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/breakfast"
                  className="hover:text-orange-500 transition"
                >
                  Breakfast
                </Link>
              </li>

              <li>
                <Link to="/meals" className="hover:text-orange-500 transition">
                  Meals
                </Link>
              </li>

              <li>
                <Link to="/snacks" className="hover:text-orange-500 transition">
                  Snacks
                </Link>
              </li>

              <li>
                <Link
                  to="/desserts"
                  className="hover:text-orange-500 transition"
                >
                  Desserts
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">Contact Us</h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-orange-500 text-lg shrink-0" />
                <span>College Campus, India</span>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="text-orange-500 text-lg shrink-0" />
                <span>support@campusbite.com</span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-orange-500 text-lg shrink-0" />
                <span>+91 98765 43210</span>
              </li>

              <li className="flex items-center gap-3">
                <FaClock className="text-orange-500 text-lg shrink-0" />
                <span>Mon - Sat: 9 AM - 8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} CampusBite. All rights reserved.</p>

          <p>Made with ❤️ for Students</p>
        </div>
      </div>
    </footer>
  );
};

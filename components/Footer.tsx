import React from "react";
import {
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import Logo from "./Logo";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Download Our App Section */}
          <div className="space-y-4">
            <Logo />

            <p className="text-sm text-gray-500 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            </p>
            <div className="flex space-x-4">
              <FaTwitter className="w-5 h-5 text-gray-600 hover:text-blue-400 cursor-pointer transition-colors" />
              <FaFacebook className="w-5 h-5 text-gray-600 hover:text-blue-600 cursor-pointer transition-colors" />
              <FaYoutube className="w-5 h-5 text-gray-600 hover:text-red-600 cursor-pointer transition-colors" />
              <FaInstagram className="w-5 h-5 text-gray-600 hover:text-pink-500 cursor-pointer transition-colors" />
              <FaWhatsapp className="w-5 h-5 text-gray-600 hover:text-green-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800">Quick Links:</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/services"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/tools"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Tools
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Policies Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800">Policies:</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/privacy-policy"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-conditions"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800">Follow Us:</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <FaTwitter className="w-4 h-4 mr-2" />
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <FaFacebook className="w-4 h-4 mr-2" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <FaYoutube className="w-4 h-4 mr-2" />
                  Youtube
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <FaInstagram className="w-4 h-4 mr-2" />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 mr-2" />
                  Whatsapp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 TaxNSure. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

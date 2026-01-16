import React from "react";
import { Link } from "react-router-dom";

const SideBar = () => {
  return (
    <>
      <div className="w-40 h-screen bg-sky-300/50 p-5">
        <ul className="space-y-4">
          <li>
            <Link to="/" className="font-bold text-white hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className=" font-bold text-white hover:text-blue-600"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="font-bold text-white hover:text-blue-600"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/profile"
              className="font-bold text-white hover:text-blue-600"
            >
              Profile
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default SideBar;

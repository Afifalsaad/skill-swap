import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../../Provider/AuthProvider";
import { RiAccountCircleFill } from "react-icons/ri";
import toast, { Toaster } from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged Out Successfully");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div>
      <div className="navbar bg-[#fff4e6] px-4 md:px-8 py-4">
        <div className="navbar">
          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn-ghost lg:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/profile">Profile</Link>
                </li>
              </ul>
            </div>
            <Link to="/" className="font-semibold text-xl">
              Skill <br />
              <span className="ml-5">swap.</span>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li className="font-semibold text-md">
                <Link to="/">Home</Link>
              </li>

              <li className="font-semibold">
                <Link to="/profile">Profile</Link>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <div></div>
            {user ? (
              <div className="relative inline-block group">
                <Link to="/profile">
                  <img
                    className="w-9 rounded-full hover:cursor-pointer"
                    src={user.photoURL || "/default-avatar.png"}
                    alt="avatar"
                  />
                </Link>

                {/* Tooltip */}
                <span className="absolute left-1/2 bg-gray-600 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 duration-200 ">
                  {user.displayName}
                </span>
              </div>
            ) : (
              <RiAccountCircleFill className="text-3xl" />
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="md:btn bg-[#f28d11] text-white rounded-3xl md:px-6 w-[100px] md:w-24 py-1.5 font-semibold md:ml-4 hover:bg-[#ca9a5f] text-center text-[12px]">
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="md:btn border-none rounded-3xl md:px-3 font-semibold w-[100px] md:w-24 text-center bg-white text-[#858583] hover:bg-[#ebceacc0] sm:text-[12px] mr-2 md:mr-0 ml-2">
                Log In
              </Link>
            )}

            {user ? (
              ""
            ) : (
              <Link
                to="/register"
                className="md:btn bg-[#f28d11] text-white rounded-3xl md:px-6 w-[100px] md:w-24 py-1.5 font-semibold md:ml-4 hover:bg-[#ca9a5f] text-center text-[12px]">
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          className: "",
          duration: 5000,
          removeDelay: 500,
          style: {
            background: "#363636",
            color: "#fff",
          },
          success: {
            duration: 5000,
            iconTheme: {
              primary: "green",
              secondary: "black",
            },
          },
        }}
      />
    </div>
  );
};

export default Navbar;

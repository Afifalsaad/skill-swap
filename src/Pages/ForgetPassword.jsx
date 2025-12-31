import React, { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useLocation } from "react-router";

const ForgetPassword = () => {
  const location = useLocation();
  const email = location.state?.email || "";
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content w-2xl flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                value={email}
                placeholder="Email"
              />
              <label className="label">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="input"
                  placeholder="Password"
                />
                <button
                  onClick={handleShowPassword}
                  className="btn btn-xs absolute top-2 right-6">
                  {showPassword ? (
                    <IoMdEyeOff className="text-xl" />
                  ) : (
                    <IoMdEye className="text-xl" />
                  )}
                </button>
              </div>

              <Link to="https://mail.google.com/">
                <button className="btn btn-neutral mt-4">
                  Change Password
                </button>
              </Link>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;

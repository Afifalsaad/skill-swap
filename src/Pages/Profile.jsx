import React, { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <div class="flex justify-center p-4">
        <div class="card w-full max-w-sm bg-base-100 shadow-md">
          <figure class="px-6 pt-6">
            <img
              src={user.photoURL}
              alt="Profile"
              class="rounded-full w-32 h-32 object-cover mx-auto"
            />
          </figure>
          <div class="card-body items-center text-center">
            <h2 class="card-title text-lg font-semibold">{user.displayName}</h2>

            <div class="mt-2 w-full">
              <p class="text-sm">
                <span className="font-bold">Email:</span> {user.email}
              </p>
            </div>
            <div>
              <Link to="/updateProfile">
                <button className="btn btn-primary">Update Profile</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useContext } from "react";
import profilePic from "../../src/assets/blank.jpg";
import { AuthContext } from "../Provider/AuthProvider";

const UpdateProfile = () => {
  const { user, updateUser, setUser, setLoading } = useContext(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const img = e.target.photo.value;
    updateUser(name, img).then(() => {
      setUser({ ...user, displayName: name, photoURL: img });
    });
    setLoading(false);
    e.target.reset();
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleUpdate}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Name"
                />
                <label className="label">Image URL</label>
                <input
                  name="photo"
                  type="text"
                  className="input"
                  placeholder="ImageURL"
                />
                <img
                  className="w-36 mx-auto rounded-full"
                  src={user.photoURL ? user.photoURL : profilePic}
                  alt=""
                />

                <button className="btn btn-neutral mt-4">Update Profile</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;

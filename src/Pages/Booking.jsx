import React from "react";
import toast, { Toaster } from "react-hot-toast";

const Booking = () => {
  const notify = () => toast.success("Booked");
  const notifyError = () => toast.error("Input Name");
  const notifyEmail = () => toast.error("Input Email");

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;

    if (!name) {
      notifyError();
      return;
    }
    if (!email) {
      notifyEmail();
      return;
    }
    e.target.reset();
    return notify();
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Book now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Name"
                  // required
                />
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                  // required
                />
                <button className="btn btn-neutral mt-4">Submit</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

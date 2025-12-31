import React from "react";
import { IoSearch } from "react-icons/io5";
import { BiLogIn } from "react-icons/bi";
import { PiHandshakeBold } from "react-icons/pi";
import form from "../../../assets/icons8-form-48.png";

const HowItWorks = () => {
  return (
    <div className="w-10/12 md:h-[400px] my-20 mx-auto">
      <div className="text-center mb-5">
        <h1 className="text-4xl font-bold">
          How it <span className="text-[#4a9293]">works</span>
        </h1>
        <p className="text-sm mt-2 text-[#969696]">
          Take a look how our website works. Follow these instruction.
        </p>
      </div>
      <div className=" grid grid-cols-2 md:grid-cols-9 gap-4  *:border *:border-[#e4d7f7] *:bg-[#ebe3fa7b]">
        <div className="card bg-base-100 text-center card-md shadow-sm md:col-span-5">
          <div className="card-body grid-cols-4">
            <div className="p-1 w-8 h-8 rounded-full bg-[#e1cdff]">
              <h2 className="font-semibold ">1</h2>
            </div>
            <div className="flex gap-2 items-center justify-center">
              <img className="w-8" src={form} alt="" />
              <h2 className="text-xl font-semibold">Sign Up</h2>
            </div>
            <p>Create your free account in just a few clicks.</p>
          </div>
        </div>
        <div className="card bg-base-100 card-md shadow-sm md:col-span-4">
          <div className="card-body grid-cols-4 text-center">
            <div className="p-1 w-8 h-8 rounded-full bg-[#e1cdff]">
              <h2 className="font-semibold ">2</h2>
            </div>
            <div className="flex gap-2 items-center justify-center">
              <BiLogIn className="text-xl"></BiLogIn>
              <h2 className="text-xl font-semibold">Easy Login</h2>
            </div>
            <p>Login in with google or Email easily.</p>
          </div>
        </div>
        <div className="card bg-base-100 card-md shadow-sm md:col-span-4">
          <div className="card-body grid-cols-4 text-center">
            <div className="p-1 w-8 h-8 rounded-full bg-[#e1cdff]">
              <h2 className="font-semibold ">3</h2>
            </div>
            <div className="flex gap-2 items-center justify-center">
              <IoSearch className="text-xl"></IoSearch>
              <h2 className="text-xl font-semibold"> Browse Skills</h2>
            </div>
            <p>Explore available mentors and courses in your area.</p>
          </div>
        </div>
        <div className="card bg-base-100 card-md shadow-sm md:col-span-5">
          <div className="card-body grid-cols-4 text-center">
            <div className="p-1 w-8 h-8 rounded-full bg-[#e1cdff]">
              <h2 className="font-semibold ">4</h2>
            </div>
            <div className="flex gap-2 items-center justify-center">
              <PiHandshakeBold className="text-xl" />
              <h2 className="text-xl font-semibold">Book & Learn</h2>
            </div>
            <p>Connect with a provider and start learning instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

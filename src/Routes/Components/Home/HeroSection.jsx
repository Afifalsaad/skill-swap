import React from "react";
import Img from "../../../assets/8b1cea624eecc32b2571d0c9c66164ee-removebg-preview.png";
import { Link } from "react-router";
import Book from "../../../assets/open-book.png";
import Team from "../../../assets/team.png";
import Speech from "../../../assets/speech-bubble.png";
import Feedback from "../../../assets/feedback.png";

const HeroSection = () => {
  return (
    <div className="flex gap-2 justify-between items-center bg-[#fff4e6] px-4 md:px-18 rounded-b-2xl">
      <div>
        <div>
          <h1 className="md:text-5xl text-xl font-bold text-[#414575]">
            <span className="text-[#f28d11]">Teach</span> what you know <br />{" "}
            <span className="text-[#f28d11]">Learn</span> what you love
          </h1>
          <p className="md:text-sm text-[10px] font-semibold mt-2">
            Skillwrap is an interesting platform that will help you to learn
            skills
            <br /> in exchange of your skills
          </p>
          <div className="my-4 flex flex-col gap-2 md:flex-row">
            <Link
              to="/login"
              className="md:btn text-center rounded-3xl md:px-6 py-1.5 font-semibold w-[100px] md:w-36 bg-[#f28d11] text-white hover:bg-[#d29f62] text-[12px]">
              Get Started
            </Link>
            <Link
              to="/skills"
              className="md:btn bg-[#fff4e6] border-[#f28d11] text-[#f28d11] rounded-3xl md:px-6 w-[100px] md:w-36 py-1.5 font-semibold md:ml-4 hover:bg-[#ebceacc0] text-center text-[12px]">
              More Skills
            </Link>
          </div>
        </div>
      </div>
      <div className="relative">
        <img className="w-[300px] " src={Img} alt="" />
        <div className="hidden md:block">
          <div className="bg-white/50 absolute md:top-25 md:left-50 md:w-40 p-2 flex items-center gap-2 rounded-xl">
            <div>
              <img className="w-8" src={Team} alt="" />
            </div>
            <div>
              <h1 className="font-bold">50k+</h1>
              <p className="text-[#858583]">Active users</p>
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="absolute md:bottom-30 md:left-40 w-[200px] p-2 bg-white/80 flex items-center gap-2 rounded-xl">
            <div>
              <img className="w-8" src={Speech} alt="" />
            </div>
            <div>
              <h1 className="font-bold">100k+</h1>
              <p className="text-[#858583]">Connection made</p>
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="absolute top-16 right-48 w-[200px] p-2 bg-white/50 flex items-center gap-2 rounded-xl">
            <div>
              <img className="w-10" src={Feedback} alt="" />
            </div>
            <div>
              <h1 className="font-bold">4.9</h1>
              <p className="text-[#858583]">Average rating</p>
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="absolute bottom-16 right-60 w-[200px] p-2 bg-white/60 flex items-center gap-2 rounded-xl">
            <div>
              <img className="w-8" src={Book} alt="" />
            </div>
            <div>
              <h1 className="font-bold">10k+</h1>
              <p className="text-[#858583]">Skills shared</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

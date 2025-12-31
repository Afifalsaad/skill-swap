import React, { useEffect } from "react";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { MdArrowRightAlt } from "react-icons/md";

const Features = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
    setTimeout(() => {
      AOS.refresh();
    }, 200);
  }, []);

  return (
    <div className="my-28">
      <div className="mb-6 text-center">
        <h1 className="text-4xl font-bold mb-2">
          Top Rated <span className="text-[#4a9293]">Providers</span>
        </h1>
        <p className="text-[#969696]">Take a look at top rated providers.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-10 max-w-5xl mx-auto">
        <div
          data-aos="fade-up"
          className="flex flex-col card-xl justify-center items-center bg-base-100 shadow-md hover:cursor-pointer hover:shadow-xl hover:scale-105 transition ease-in-out">
          <div className="p-4 md:p-10 text-center">
            <img
              className="rounded-full w-[100px] h-[100px] mb-2 mx-auto"
              src="https://images.unsplash.com/photo-1582592910328-6ed84d453cbe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
            />

            <h2 className="text-2xl font-bold text-center">David Luke</h2>
            <p className="text-[14px] text-center">Guitar Mentor</p>
            <div className="rating">
              <input
                type="radio"
                name="rating-David"
                className="mask mask-star"
                aria-label="1 star"
              />
              <input
                type="radio"
                name="rating-David"
                className="mask mask-star"
                aria-label="2 star"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-David"
                className="mask mask-star"
                aria-label="3 star"
              />
              <input
                type="radio"
                name="rating-David"
                className="mask mask-star"
                aria-label="4 star"
              />
              <input
                type="radio"
                name="rating-David"
                className="mask mask-star"
                aria-label="5 star"
              />
            </div>
          </div>
        </div>
        <div
          data-aos="zoom-in"
          className="flex flex-col justify-center items-center bg-base-100 card-xl shadow-md hover:cursor-pointer hover:shadow-xl hover:scale-105 transition ease-in-out ">
          <div className="p-4 md:p-10 text-center">
            <img
              className="rounded-full w-[100px] h-[100px] mb-2 mx-auto"
              src="https://images.unsplash.com/photo-1603575448878-868a20723f5d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
            />

            <h2 className="text-2xl font-bold text-center">
              Christian Buehner
            </h2>
            <p className="text-[14px] text-center">Web developer</p>
            <div className="rating">
              <input
                type="radio"
                name="rating-Buehner"
                className="mask mask-star"
                aria-label="1 star"
              />
              <input
                type="radio"
                name="rating-Buehner"
                className="mask mask-star"
                aria-label="2 star"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-Buehner"
                className="mask mask-star"
                aria-label="3 star"
              />
              <input
                type="radio"
                name="rating-Buehner"
                className="mask mask-star"
                aria-label="4 star"
              />
              <input
                type="radio"
                name="rating-Buehner"
                className="mask mask-star"
                aria-label="5 star"
              />
            </div>
          </div>
        </div>
        <div
          data-aos="fade-down"
          className="flex flex-col justify-center items-center bg-base-100 card-xl shadow-md hover:cursor-pointer hover:shadow-xl md:hover:scale-105 transition ease-in-out">
          <div className="p-4 md:p-10 text-center">
            <img
              className="rounded-full w-[100px] h-[100px] mb-2 mx-auto"
              src="https://plus.unsplash.com/premium_photo-1661288474987-1e90159ff2ca?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
            />

            <h2 className="text-2xl font-bold text-center">Ashton Hiller</h2>
            <p className="text-[14px] text-center">Chef</p>
            <div className="rating">
              <input
                type="radio"
                name="rating-Ashton"
                className="mask mask-star"
                aria-label="1 star"
              />
              <input
                type="radio"
                name="rating-Ashton"
                className="mask mask-star"
                aria-label="2 star"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-Ashton"
                className="mask mask-star"
                aria-label="3 star"
              />
              <input
                type="radio"
                name="rating-Ashton"
                className="mask mask-star"
                aria-label="4 star"
              />
              <input
                type="radio"
                name="rating-Ashton"
                className="mask mask-star"
                aria-label="5 star"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;

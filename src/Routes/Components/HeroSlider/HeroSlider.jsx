import React from "react";
import Swiper from "swiper/bundle";
import "swiper/css/bundle";

const HeroSlider = () => {
  return (
    <div className="w-11/12 mx-auto my-20 ">
      <div className="text-4xl text-center font-bold mb-15">
        <h1>Our Services</h1>
      </div>
      <div className="carousel w-full rounded-2xl">
        <div
          id="slide1"
          className="carousel-item relative w-full"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
          <div className="bg-black/50 w-full flex flex-col justify-center items-center text-white">
            <h1 className="text-xl md:text-4xl font-semibold mb-2">
              Build Your Local Network
            </h1>
            <p className="text-[10px] md:text-xl w-[300px] md:w-full text-center">
              Connect with local learners, trade your unique skills, and grow
              your community together.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide2"
          className="carousel-item relative w-full"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1628440501245-393606514a9e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
          <div className="bg-black/50 w-full flex flex-col justify-center items-center text-white">
            <h1 className="text-xl md:text-4xl font-semibold mb-2">
              Learn. Share. Grow Together.
            </h1>
            <p className="text-[10px] md:text-xl w-[300px] md:w-full text-center">
              Exchange your skills — from coding to cooking — and connect with
              people who help you learn faster.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide3"
          className="carousel-item relative w-full h-[150px] md:h-[400px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
          <div className="bg-black/50 w-full flex flex-col justify-center items-center text-white">
            <h1 className="text-xl md:text-4xl font-semibold mb-2">
              Teach What You Love
            </h1>
            <p className="text-[10px] md:text-xl w-[300px] md:w-full text-center">
              Become a mentor in your community — guide others, share expertise,
              and make new friends.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle ">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;

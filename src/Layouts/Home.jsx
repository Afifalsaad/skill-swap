import React, { Suspense } from "react";
import Navbar from "../Routes/Components/Navbar/Navbar";
import Footer from "../Routes/Components/Footer/Footer";
import HeroSection from "../Routes/Components/Home/HeroSection";
import Cards from "../Routes/Components/Home/Cards";
import { Outlet } from "react-router";
import Features from "../Routes/Components/Features/Features";
import HeroSlider from "../Routes/Components/HeroSlider/HeroSlider";
import HowItWorks from "../Routes/Components/How It Works section/HowItWorks";
import Other from "../Routes/Components/Other/Other";

const Home = () => {
  return (
    <div>
      <HeroSection></HeroSection>
      <HeroSlider></HeroSlider>
      <Suspense fallback="Loading">
        <Cards></Cards>
      </Suspense>
      <Features></Features>
      <HowItWorks></HowItWorks>
      <Other></Other>
    </div>
  );
};

export default Home;

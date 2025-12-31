import React, { useContext } from "react";
import Navbar from "../Routes/Components/Navbar/Navbar";
import Footer from "../Routes/Components/Footer/Footer";
import { Outlet } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import "../Layouts/CSS/homelayout.css";

const HomeLayout = () => {
  const { loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center mx-auto">
        <div class="loader"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <header>
        <Navbar></Navbar>
      </header>

      <main>
        <Outlet></Outlet>
      </main>

      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;

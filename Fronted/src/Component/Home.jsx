import React from "react";
import { Navbar } from "./Navbar/Navbar";
import { Hero } from "./Hero/Hero";
import { Footer } from "./Footer/Footer";

export const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Footer/>
    </>
  );
};

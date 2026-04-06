import React from "react";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";
import Books from "./Books";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Books />
      <Contact />
    </div>
  );
};

export default Home;

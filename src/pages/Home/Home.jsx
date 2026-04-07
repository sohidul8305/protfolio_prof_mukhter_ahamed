import React from "react";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";
import Books from "./Books";
import Papers from "./papers";
import Links from "./Links";

const Home = () => {
  return (
    <div>
      <Hero />

      <Links />
      <Books />
      <Contact />
    </div>
  );
};

export default Home;

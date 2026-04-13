import React from "react";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";
import Books from "./Books";
import Papers from "./papers";
import Links from "./Links";
import HomeEvents from "./HomeEvents";

const Home = () => {
  return (
    <div>
      <Hero />

      <Links />
      <HomeEvents />
      <Books />
      <Contact />
    </div>
  );
};

export default Home;

import React from "react";
import Hero from "./Hero";

import Contact from "./Contact";
import Books from "./Books";
import Papers from "./papers";
import Links from "./Links";
import HomeEvents from "./HomeEvents";
import AboutHome from "./AboutHome";

const Home = () => {
  return (
    <div>
      <Hero />

      <Links />
      <AboutHome />
      <HomeEvents />
      <Books />
      <Contact />
    </div>
  );
};

export default Home;

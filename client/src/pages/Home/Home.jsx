import React from "react";
import Hero from "./Hero";

import Contact from "./Contact";
import Books from "./Books";
import Papers from "./papers";
import Links from "./Links";
import HomeEvents from "./HomeEvents";
import AboutHome from "./AboutHome";
import VideosHome from "./VideosHome";
import Quotes from "./Quotes";
import Meet from "./Meet";
import Counseling from "./Counseling/counseling";
import GalleryHome from "./GalleryHome";
import TvProgramme from "./TvProgramme";

const Home = () => {
  return (
    <div>
      <Hero />
      <VideosHome />
      <Links />
      <Quotes />
      <AboutHome />
      <TvProgramme />
      <Counseling />
      <HomeEvents />
      <GalleryHome />
      <Meet />
      <Books />
      <Contact />
    </div>
  );
};

export default Home;

import React from "react";
import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { useEffect } from "react";
import SmoothScroll from "smoothscroll-for-websites";
import Cocktails from "./components/Cocktails/Cocktails";
import About from "./components/About/About";
import Art from "./components/Art";
import Menu from "./components/Menu";
import Contacts from "./components/Contacts";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  useEffect(() => {
    SmoothScroll({
      animationTime: 800,
      stepSize: 75,

      accelerationDelta: 30,
      accelerationMax: 2,

      keyboardSupport: true,
      arrowScroll: 50,

      pulseAlgorithm: true,
      pulseScale: 4,
      pulseNormalize: 1,

      touchpadSupport: true,
    });
  }, []);
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
      <Menu />
      <Contacts />
    </main>
  );
};

export default App;

import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { profileLists } from "../../../constants";
import AboutImg from "./AboutImg";
import AboutSubContent from "./AboutSubContent";

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#about h2", {
      type: "words",
    });

    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top center",
      },
    });

    scrollTimeline
      .from(titleSplit.words, {
        opacity: 0,
        duration: 1,
        yPercent: 100,
        ease: "expo.out",
        stagger: 0.02,
      })
      .from(
        ".top-grid div, .bottom-grid div",
        {
          opacity: 0,
          duration: 1,
          ease: "power1.inOut",
          stagger: 0.04,
        },
        "-=0.5",
      );
  });
  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          <div className="md:col-span-8">
            <h2>
              Where every detail matters <span className="text-white">—</span>{" "}
              from muddle to garnish
            </h2>
          </div>

          <AboutSubContent data={profileLists} />
        </div>
      </div>

      <div className="top-grid">
        <AboutImg
          className="md:col-span-3"
          src="/images/abt1.png"
          alt="grid-img-1"
        />
        <AboutImg
          className="md:col-span-6"
          src="/images/abt2.png"
          alt="grid-img-2"
        />
        <AboutImg
          className="md:col-span-3"
          src="/images/abt5.png"
          alt="grid-img-5"
        />
      </div>

      <div className="bottom-grid">
        <AboutImg
          className="md:col-span-8"
          src="/images/abt3.png"
          alt="grid-img-3"
        />
        <AboutImg
          className="md:col-span-4"
          src="/images/abt4.png"
          alt="grid-img-4"
        />
      </div>
    </div>
  );
};

export default About;

import React from "react";
import { openingHours, socials } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

const Contacts = () => {
  useGSAP(() => {
    const split = SplitText.create("#contact-title", {
      type: "chars, words",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#contact",
        start: "top 62%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(split.chars, {
      yPercent: 110,
      opacity: 0,
      rotateX: 35,
      stagger: 0.014,
      duration: 1.25,
      ease: "power4.out",
    })
      .from(
        ".contact-block",
        {
          y: 80,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.8",
      )
      .from(
        ".social-link",
        {
          scale: 0.4,
          opacity: 0,
          rotation: -20,
          stagger: 0.06,
          duration: 0.8,
          ease: "back.out(1.6)",
        },
        "-=0.5",
      )
      .from(
        "#f-left-leaf",
        {
          y: 120,
          opacity: 0,
          rotation: 10,
          duration: 1.8,
          ease: "power2.out",
        },
        "-=1.2",
      )
      .from(
        "#f-right-leaf",
        {
          y: -120,
          opacity: 0,
          rotation: -10,
          duration: 1.8,
          ease: "power2.out",
        },
        "-=1.5",
      )
      .from(
        ".drink-img",
        {
          x: 100,
          opacity: 0,
          rotation: -10,
          duration: 2,
          ease: "power2.out",
        },
        "-=2",
      );
  });

  return (
    <footer id="contact">
      <div className="bg-layer" />
      <div className="radial-layer" />

      <img src="/images/footer-left-leaf.png" id="f-left-leaf" alt="" />
      <img src="/images/footer-right-leaf.png" id="f-right-leaf" alt="" />

      <div className="content">
        <h2 id="contact-title">Where to Find Us</h2>

        <div className="contacts-grid">
          <div className="contact-block">
            <h3>Our Location</h3>
            <p>
              Villa Park, Birmingham B6 6HE.
              <br />
              London, US
            </p>
          </div>

          <div className="contact-block">
            <h3>Contact</h3>
            <p>
              (777) 987-654-321
              <br />
              <a href="mailto:hello@jsmcocktail.com">cocktails@mojito.com</a>
            </p>
          </div>

          <div className="contact-block">
            <h3>Open Daily</h3>

            <div className="hours">
              {openingHours.map((day) => (
                <div key={day.day} className="hour-row">
                  <span>{day.day}</span>
                  <span>{day.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-block">
            <h3>Follow Us</h3>

            <div className="socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <img src={social.icon} alt={social.name} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <img src="/images/footer-drinks.png" className="drink-img" alt="" />
    </footer>
  );
};

export default Contacts;

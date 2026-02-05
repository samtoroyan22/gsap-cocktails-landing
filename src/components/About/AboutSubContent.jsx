import React from "react";

const AboutSubContent = ({ data }) => {
  return (
    <div className="sub-content">
      <p>
        At our cocktail haven, we blend artistry and precision to create
        unforgettable drinks. Using only the freshest ingredients and
        time-honored techniques, our mixologists craft everything from timeless
        classics to bold, innovative concoctions. Join us for an experience
        where passion meets perfection in every glass.
      </p>

      <div>
        <p className="md:text-3xl text-xl font-bold">
          <span>4.7</span>/5
        </p>
        <p className="text-sm text-white-100">More than 12,000 customers</p>
        <div className="flex flex-row items-center mt-2">
          {data.map((profile, index) => (
            <img
              key={index}
              src={profile.imgPath}
              alt={`profile-${index + 1}`}
              className="profiles"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSubContent;

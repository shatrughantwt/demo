import React from "react";
import profilePic from "../assets/shatrughan.jpeg";
import { LuGithub, LuLinkedin } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { TbFileCv } from "react-icons/tb";

const Hero = () => {
  const socials = [
    {
      name: "GitHub",
      icon: <LuGithub />,
      link: "https://github.com/shatrughantwt",
    },
    { name: "X", icon: <FaXTwitter />, link: "https://x.com/shatrughantwt" },
    {
      name: "LinkedIn",
      icon: <LuLinkedin />,
      link: "https://www.linkedin.com/in/shatrughantwt/",
    },
    { name: "Resume", icon: <TbFileCv />, link: "#" },
  ];

  return (
    <section>
      {/* Profile & Icons */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between items-center">
        <img
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
          src={profilePic}
          alt="Shatrughan — Full Stack Developer"
        />

        <ul className="flex justify-center gap-4 sm:gap-6 text-2xl sm:text-3xl mt-3">
          {socials.map((item) => (
            <li key={item.name} className="relative group">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="hover:text-gray-700 transition-colors"
              >
                {item.icon}
              </a>

              {/* Decorative tooltip: keep for visual users; native title provides accessible label */}
              <span
                role="tooltip"
                aria-hidden="true"
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-[-4px] transition-all duration-200 text-sm font-medium text-white bg-black px-2 py-1 rounded-md whitespace-nowrap z-10"
              >
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Text Section */}
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-black text-center sm:text-left">
        Shatrughan
      </h1>
      <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-relaxed text-gray-700 max-w-3xl">
        I enjoy building things from scratch — from idea to production. I care a
        lot about writing clean, fast code and keeping things simple.
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-3 mt-6 text-gray-700 font-bold justify-center sm:justify-start">
        {["FullStack", "AI Agent"].map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-md px-4 sm:px-6 py-0.5 text-base sm:text-lg border border-dashed border-black/60 text-black shadow bg-[var(--primary)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Hero;

import React from "react";

const Experience = () => {
  return (
    <section>
      <h1 className="font-bold text-3xl my-4">Experience</h1>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-5">
        <img
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
          src="/acme.png"
          alt="Acmegrade Logo"
        />
        <div>
          <h2 className="font-bold text-lg sm:text-xl">Acmegrade</h2>
          <p className="text-[var(--text-blackary)]">Web Developer Intern</p>
        </div>
      </div>

      <hr className="mt-8 border-black" />
    </section>
  );
};

export default Experience;

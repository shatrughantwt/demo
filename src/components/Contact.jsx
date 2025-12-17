import React from "react";

const Contact = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold">Contact</h1>

      <div className="mt-6 py-5 px-4 sm:px-6 text-lg flex justify-center items-center text-center rounded-xl font-semibold transition-colors border border-dashed border-black/60 shadow bg-[var(--primary)]">
        <div className="w-full max-w-md">
          <p className="text-[var(--text-blackary)]">
            Contact me at{" "}
            <a
              className="text-black underline hover:text-gray-600"
              href="mailto:shatrughanm485@gmail.com"
            >
              shatrughanm485@gmail.com
            </a>{" "}
            or reach out directly on{" "}
            <a
              className="text-black underline hover:text-gray-600"
              href="https://x.com/Shatrughantwt"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
``;

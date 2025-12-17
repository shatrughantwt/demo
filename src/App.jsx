import "./App.css";
import React, { Suspense, lazy } from "react";

const Hero = lazy(() => import("./components/Hero"));
const Experience = lazy(() => import("./components/Experience"));
const Pow = lazy(() => import("./components/Pow"));
const Skill = lazy(() => import("./components/Skill"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  return (
    <div>
      {/* Skip link for keyboard users */}
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>

      <header className="py-4">
        <div className="container mx-auto max-w-3xl px-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Shatrughan</h1>
          <nav aria-label="Primary" className="hidden sm:block">
            <ul className="flex gap-4 text-sm">
              <li>
                <a className="hover:underline" href="#hero">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#experience">
                  Experience
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#pow">
                  Work
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#skills">
                  Skills
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="container mx-auto max-w-3xl px-4">
        <Suspense fallback={<div className="py-20 text-center">Loading…</div>}>
          <section id="hero" className="mt-12">
            <Hero />
          </section>

          <section id="experience" className="mt-12">
            <Experience />
          </section>

          <section id="pow" className="mt-10">
            <Pow />
          </section>

          <section id="skills" className="mt-10">
            <Skill />
          </section>

          <section className="mt-10 flex justify-center">
            <Footer />
          </section>
        </Suspense>
      </main>
    </div>
  );
}

export default App;

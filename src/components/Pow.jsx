import React, { useState } from "react";
import Project from "./Project";
import Blog from "./Blog";
import Contact from "./Contact";

const Pow = () => {
  const [activeTab, setActiveTab] = useState("pow");

  const tabs = ["Pow", "Projects", "Blogs", "Contact"];

  const data = [
    {
      title: "fix(core): collapse menu automagically on route change",
      number: 12819,
      repo: "Kestra-io/Kestra",
      date: "Nov 11, 2025",
      files: 1,
      additions: "10",
      deletions: "-7",
      total: "17",
    },
    {
      title: "fix(ui): adjust padding and add gradient for cleaner layout",
      number: 12799,
      repo: "Kestra-io/Kestra",
      date: "Nov 10, 2025",
      files: 1,
      additions: "24",
      deletions: "0",
      total: "24",
    },
    {
      title: "fix(ui): make login page responsive",
      number: 12760,
      repo: "Kestra-io/Kestra",
      date: "Nov 7, 2025",
      files: 1,
      additions: "16",
      deletions: "0",
      total: "16",
    },
    {
      title: "fix(blueprints): remove total count next to pagination",
      number: 3270,
      repo: "Kestra-io/Kestra",
      date: "Nov 1, 2025",
      files: 1,
      additions: "0",
      deletions: "9",
      total: "9",
    },
    {
      title:
        "refactor(UI): convert HamburgerDropdown.vue to TypeScript with Composition API",
      number: 12416,
      repo: "Kestra-io/Kestra",
      date: "Oct 25, 2025",
      files: 1,
      additions: "2",
      deletions: "8",
      total: "10",
    },
  ];

  return (
    <section>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="flex gap-2 sm:gap-3 border my-6 sm:my-12 w-full px-2 sm:px-4 py-1.5 rounded-lg border-black bg-[var(--primary)] overflow-x-auto whitespace-nowrap"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            role="tab"
            id={`tab-${tab.toLowerCase()}`}
            aria-controls={`panel-${tab.toLowerCase()}`}
            aria-selected={activeTab === tab.toLowerCase()}
            tabIndex={activeTab === tab.toLowerCase() ? 0 : -1}
            className={`text-base sm:text-3xl font-semibold px-3 sm:px-4 py-0.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === tab.toLowerCase()
                ? "bg-black text-white"
                : "text-[var(--text-blackary)] hover:text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-6 text-[var(--text-blackary)] text-lg">
        {/* POW TAB */}
        {activeTab === "pow" && (
          <>
            <section>
              <h1 className="text-3xl font-bold my-8">Proof Of Work</h1>

              {/* PR CARDS (Scrollable) */}
              <div
                className="mt-6 p-3 sm:p-4 flex flex-col gap-4 sm:gap-6 rounded-xl max-h-[360px] sm:max-h-[450px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
                role="tabpanel"
                id={`panel-pow`}
                aria-labelledby={`tab-pow`}
              >
                {data.map((pr) => (
                  <div
                    key={pr.number}
                    className="border border-black rounded-xl p-4 sm:p-5 hover:border-gray-500 transition"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h2 className="text-base sm:text-lg font-semibold text-black">
                          {pr.title} <span>#{pr.number}</span>
                        </h2>
                        <p className="text-sm">{pr.repo}</p>
                      </div>

                      <span className="bg-purple-700 text-white px-3 py-1 rounded-full text-sm self-start sm:self-center">
                        Merged
                      </span>
                    </div>

                    {/* Stats */}
                    <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-3 text-sm">
                      <span>{pr.date}</span>
                      <span>{pr.files} files</span>

                      <span className="text-green-600">
                        +{Math.abs(Number(pr.additions))}
                      </span>
                      <span className="text-red-600">
                        -{Math.abs(Number(pr.deletions))}
                      </span>

                      <span>{pr.total} total changes</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* OTHER TABS */}
        {activeTab === "projects" && (
          <div
            role="tabpanel"
            id={`panel-projects`}
            aria-labelledby={`tab-projects`}
          >
            <Project />
          </div>
        )}
        {activeTab === "blogs" && (
          <div role="tabpanel" id={`panel-blogs`} aria-labelledby={`tab-blogs`}>
            <Blog />
          </div>
        )}
        {activeTab === "contact" && (
          <div
            role="tabpanel"
            id={`panel-contact`}
            aria-labelledby={`tab-contact`}
          >
            <Contact />
          </div>
        )}
      </div>
    </section>
  );
};

export default Pow;

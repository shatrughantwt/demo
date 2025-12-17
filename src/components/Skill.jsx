import React from "react";
import {
  SiJavascript,
  SiTypescript,
  // SiPython,
  SiReact,
  SiExpress,
  SiNodedotjs,
  SiPrisma,
  SiPostgresql,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
  SiGit,
  SiKubernetes,
  SiGithub,
} from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
  // { name: "Python", icon: <SiPython />, color: "#3776AB" },
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#000000" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "#06B6D4" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
  { name: "Express", icon: <SiExpress />, color: "#000000" },
  { name: "Git", icon: <SiGit />, color: "#F05032" },
  { name: "GitHub", icon: <SiGithub />, color: "#181717" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "Postgres", icon: <SiPostgresql />, color: "#336791" },
  { name: "Prisma", icon: <SiPrisma />, color: "#0C344B" },
  { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
  { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5" },
];

const Skill = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold my-12">Skills</h1>

      <div className="mt-5 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-md px-4 py-1 text-sm font-semibold border border-dashed border-black/60 shadow bg-[var(--primary)]"
          >
            <span style={{ color: skill.color }}>{skill.icon}</span>
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skill;

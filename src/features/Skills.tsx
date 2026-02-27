"use client";

import { useAppContext } from "@/context/app-context";
import { assets } from "@/assets/index";
import Image from "next/image";

const skills_icons = [
  {
    path: assets.react_icon,
    title: "react",
  },
  {
    path: assets.reactrouter_icon,
    title: "router",
  },
  {
    path: assets.nextjs_icon,
    title: "nextjs",
  },
  {
    path: assets.ai_icon,
    title: "ai",
  },
  {
    path: assets.c_plusplus_icon,
    title: "c++",
  },
  {
    path: assets.css3_icon,
    title: "css3",
  },
  {
    path: assets.express_icon,
    title: "express",
  },
  {
    path: assets.git_icon,
    title: "git",
  },
  {
    path: assets.html5_icon,
    title: "html5",
  },
  {
    path: assets.git_lab_icon,
    title: "gitlab",
  },
  {
    path: assets.js_icon,
    title: "javascript",
  },
  {
    path: assets.mongodb_icon,
    title: "mongo db",
  },
  {
    path: assets.nestjs_icon,
    title: "nestjs",
  },
  {
    path: assets.sql_icon,
    title: "sql",
  },
  {
    path: assets.styled_components_icon,
    title: "styled",
  },
  {
    path: assets.tailwindcss_icon,
    title: "tailwindcss",
  },
  {
    path: assets.ts_icon,
    title: "typescript",
  },
  {
    path: assets.vercel_icon,
    title: "vercel",
  },
  {
    path: assets.vs_code_icon,
    title: "vs code",
  },
];
export default function Skills() {
  const { current_theme } = useAppContext();
  const icon_color = current_theme == "dark" ? "contrast-50" : "contrast-100";
  return (
    <section className="m-4 lg:mt-12">
      <h1 className="text-center text-[2rem] font-bold my-4">
        Tools That I Have
      </h1>
      <div className="carousel-container">
        <div className="carousel-tracl flex gap-10 items-center">
          {skills_icons.map((skill, Idx) => (
            <div key={Idx} className="icon-container">
              <Image
                className={`w-15 h-15 ${icon_color} `}
                src={skill.path}
                alt={skill.title}
              />
              <span>{skill.title}</span>
            </div>
          ))}
          {skills_icons.map((skill, Idx) => (
            <div key={skill.title} className="icon-container">
              <Image
                className={`w-15 h-15 ${icon_color} `}
                src={skill.path}
                alt={skill.title}
              />
              <span>{skill.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// app/page.tsx

"use client"

import { useEffect, useState } from "react"
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa"
import ThemeToggle from "@/components/theme-toggle"


type ProjectAction = {
  label: string
  href: string
}

type Project = {
  title: string
  year: string
  image: string
  description: string
  impact: string
  stack: string[]
  actions: ProjectAction[]
  video?: string
}

const projects: Project[] = [
  {
    title: "PMII UNPAM Platform",

    year: "2025",

    video: "https://www.youtube.com/embed/UpBu4Ea5rNU",

    image:
      "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/img/pmiiunpamcom-cover.webp",

    description:
      "Centralized organizational platform designed to improve communication, information access, and digital operational workflows.",

    impact:
      "Improved digital accessibility and organizational communication efficiency through centralized information systems and scalable cloud deployment.",

    stack: [
      "Next.js",
      "Supabase",
      "TailwindCSS",
      "Netlify",
    ],

    actions: [
      {
        label: "Visit Project",
        href: "https://pmiiunpam.com",
      },

      {
        label: "View Case Study",
        href: "/projects/pmii-unpam",
      },
    ],
  },

  {
    title: "Inventory Forecasting System",

    year: "2025",


    video: "https://www.youtube.com/embed/IybhoK4HZrM?si=yKse18s4Sv3MakwV",

    image:
      "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/img/kulinastock-cover.webp",

    description:
      "Inventory management system designed to optimize stock availability through demand forecasting, transaction tracking, and intelligent replenishment planning.",

    impact:
      "Helped streamline inventory operations by providing accurate demand predictions, stock monitoring, and actionable replenishment insights.",
    stack: [
      "Next.js",
      "Supabase",
      "Holt-Winters",
      "REST API",
      "TailwindCSS",
    ],

    actions: [
      {
        label: "View Case Study",
        href: "/projects/inventory-forecasting",
      },
    ],
  },
  {
    title: "Employee Management REST API",

    year: "2024",

    image:
      "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/img/employeemanagement-cover.webp",

    description:
      "REST API backend system for employee attendance, payroll workflows, authentication, and operational management.",

    impact:
      "Improved maintainability and operational efficiency through scalable backend architecture and structured authentication workflows.",

    stack: [
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
    ],

    actions: [
      {
        label: "Visit Project",
        href:
          "https://github.com/akhsyaUbaidika/employee_management",
      },
    ],
  },

]



export default function HomePage() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const [darkMode, setDarkMode] =
    useState(false)

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${darkMode
        ? "bg-black text-white"
        : "bg-[#f5f5f2] text-zinc-900"
        }`}
    >
      {/* CONTAINER */}
      <div className="mx-auto max-w-3xl px-6 py-10 sm:px-8">
        {/* NAVBAR */}
        <header className="flex items-center justify-between">
          <div className="font-mono text-xl font-semibold text-green-600">
            ~/akhsya
          </div>

          {/* <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="font-mono text-sm text-green-600 transition hover:opacity-70"
          >
            [{darkMode ? "dark" : "light"}]
          </button> */}
          <ThemeToggle
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        </header>

        {/* HERO */}
        <section className="pt-24">
          <div className="flex items-center gap-5">
            <img
              src="https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/img/light-profile-square.webp"
              alt="Akhsya Ubaidika"
              className="h-20 w-20 rounded-full object-cover grayscale-[80%]"
            />

            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Akhsya Ubaidika
              </h1>

              <p className="mt-1 text-zinc-500">
                Web Developer & System Solution Builder
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-4xl">
              Builder of operational systems,
              mostly web based.
            </h2>

            <p className={`mt-8 max-w-2xl text-xl leading-9 transition-colors ${darkMode
              ? "text-zinc-400"
              : "text-zinc-600"
              }`}>
              Focused on building scalable systems for
              organizations, operational workflows,
              and business processes using practical
              modern web technologies.
            </p>

            {/* SOCIAL */}
            <div className="mt-10 flex items-center gap-5">
              <a
                href="https://github.com/akhsyaUbaidika"
                target="_blank"
                className="text-zinc-400 transition hover:-translate-y-0.5 hover:text-black"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://linkedin.com/in/akhsya-ubaidika"
                target="_blank"
                className="text-zinc-400 transition hover:-translate-y-0.5 hover:text-[#0A66C2]"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="pt-28">
          <p className="text-sm text-zinc-400">
            selected projects
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <button
                key={project.title}
                onClick={() =>
                  setSelectedProject(project)
                }
                className={`group overflow-hidden rounded-2xl border text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${darkMode
                  ? "border-zinc-800 bg-zinc-950"
                  : "border-zinc-200 bg-white"
                  }`}
              >
                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold leading-snug">
                      {project.title}
                    </h3>

                    <span className="shrink-0 text-sm text-zinc-400">
                      {project.year}
                    </span>
                  </div>

                  <p className={`mt-3 line-clamp-2 text-sm leading-7 ${darkMode
                    ? "text-zinc-400"
                    : "text-zinc-600"
                    }`}>
                    {project.description}
                  </p>

                  {/* STACK PREVIEW */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack
                      .slice(0, 2)
                      .map((item) => (
                        <span
                          key={item}
                          className={`rounded-full border px-3 py-1 text-xs ${darkMode
                            ? "border-zinc-700 text-zinc-300"
                            : "border-zinc-200 text-zinc-600"
                            }`}
                        >
                          {item}
                        </span>
                      ))}

                    {project.stack.length > 2 && (
                      <span className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-500">
                        +
                        {project.stack.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="pt-28">
          <p className="text-sm text-zinc-400">
            experience
          </p>

          <div className="mt-10 space-y-8">
            <div className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-6">
              <div>
                <h3 className="text-xl font-semibold">
                  Head of UPZ UNPAM
                </h3>

                <p className="mt-2 text-zinc-600">
                  Operational coordination and
                  organizational communication workflows.
                </p>
              </div>

              <span className="text-sm text-zinc-400">
                2023
              </span>
            </div>

            <div className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-6">
              <div>
                <h3 className="text-xl font-semibold">
                  PMII Organizational Experience
                </h3>

                <p className="mt-2 text-zinc-600">
                  Organizational development,
                  collaboration, and operational activities.
                </p>
              </div>

              <span className="text-sm text-zinc-400">
                Ongoing
              </span>
            </div>
          </div>
        </section>

        {/* RESUME */}
        <section className="flex justify-center pt-20">

          <a
            href="https://drive.google.com/file/d/13rta4lT3q9NgXWwMK-eDMHb3Vq10uByb/view"
            target="_blank"
            className="group relative inline-flex items-center overflow-hidden rounded-full"
          >

            {/* BACKGROUND SLIDE */}
            <div
              className={`absolute inset-0 translate-x-[-100%] rounded-full transition-transform duration-500 group-hover:translate-x-0 ${darkMode
                ? "bg-white"
                : "bg-black"
                }`}
            />

            {/* CONTENT */}
            <div
              className={`relative flex items-center gap-4 rounded-full border px-5 py-3 transition-colors duration-500 ${darkMode
                ? "border-zinc-700 text-white"
                : "border-zinc-300 text-black"
                }`}
            >

              {/* ICON */}
              <div className="relative flex h-5 w-5 items-center justify-center">

                {/* ARROW */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`absolute transition-all duration-300 ${darkMode
                    ? "group-hover:text-black"
                    : "group-hover:text-white"
                    } group-hover:opacity-0 group-hover:scale-75`}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>

                {/* DOWNLOAD */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`absolute opacity-0 scale-75 transition-all duration-300 ${darkMode
                    ? "group-hover:text-black"
                    : "group-hover:text-white"
                    } group-hover:opacity-100 group-hover:scale-100`}
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>

              </div>

              {/* TEXT */}
              <span
                className={`relative z-10 text-sm font-medium tracking-tight transition-colors duration-500 ${darkMode
                  ? "group-hover:text-black"
                  : "group-hover:text-white"
                  }`}
              >
                open resume.pdf
              </span>

            </div>

          </a>

        </section>

        {/* FOOTER */}
        <footer className="pb-12 pt-32">
          <p className="text-sm text-zinc-400">
            akhsya.cloud
          </p>
        </footer>
      </div>

      {/* MODAL */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`modal-scroll max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl shadow-2xl transition-colors ${darkMode
              ? "bg-zinc-950"
              : "bg-white"
              }`}
          >
            {/* IMAGE */}
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="aspect-[16/8] w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-8 sm:p-10">
              {/* HEADER */}
              <div className="flex items-start justify-between gap-5">
                <div>
                  <h3 className={`max-w-2xl text-4xl font-bold tracking-tight ${darkMode
                    ? "text-white"
                    : "text-zinc-900"
                    }`}>
                    {selectedProject.title}
                  </h3>

                  <p className="mt-3 text-zinc-400">
                    {selectedProject.year}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setSelectedProject(null)
                  }
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${darkMode
                    ? "border-zinc-700 text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    : "border-zinc-200 text-zinc-400 hover:bg-zinc-100 hover:text-black"
                    }`}
                >
                  ✕
                </button>
              </div>

              {/* DESCRIPTION */}
              <p className={`mt-10 max-w-3xl text-lg leading-9 ${darkMode
                ? "text-zinc-300"
                : "text-zinc-600"
                }`}>
                {selectedProject.description}
              </p>

              {/* DEMO VIDEO */}
              {selectedProject.video && (
                <div className="mt-10">

                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                    Demo
                  </p>

                  <div className="mt-5 max-w-2xl overflow-hidden rounded-3xl border border-zinc-200">

                    <iframe
                      src={selectedProject.video}
                      title={`${selectedProject.title} Demo`}
                      className="aspect-video w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />

                  </div>

                </div>
              )}

              {/* STACK */}
              <div className="mt-10">
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                  Technology Stack
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {selectedProject.stack.map(
                    (item) => (
                      <span
                        key={item}
                        className={`rounded-full border px-4 py-2 text-sm ${darkMode
                          ? "border-zinc-700 text-zinc-200"
                          : "border-zinc-200 text-zinc-700"
                          }`}
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* IMPACT */}
              <div className={`mt-10 rounded-2xl border p-6 ${darkMode
                ? "border-zinc-800 bg-zinc-900"
                : "border-zinc-200 bg-zinc-50"
                }`}>
                <p className={`text-sm ${darkMode
                  ? "text-zinc-500"
                  : "text-zinc-400"
                  }`}>
                  Impact
                </p>

                <p className={`mt-4 max-w-3xl leading-8 ${darkMode
                  ? "text-zinc-300"
                  : "text-zinc-700"
                  }`}>
                  {selectedProject.impact}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="mt-10 flex flex-wrap items-center gap-6">
                {selectedProject.actions.map((action) => {
                  const isExternal =
                    action.href.startsWith("http")

                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target={
                        isExternal
                          ? "_blank"
                          : "_self"
                      }
                      className={`group inline-flex items-center gap-2 text-lg font-medium transition ${darkMode
                        ? "text-zinc-200 hover:text-white"
                        : "text-zinc-800 hover:text-black"
                        }`}
                    >
                      {action.label}

                      <span className="transition group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )
      }
    </main >
  )
}
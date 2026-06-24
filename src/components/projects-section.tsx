"use client"

import { useState } from "react"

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

type Props = {
    darkMode: boolean
    projects: Project[]
}

export default function ProjectsSection({
    darkMode,
    projects,
}: Props) {
    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null)

    return (
        <>
            {/* PROJECTS */}
            <section className="pt-28">

                <p
                    className={`text-sm ${darkMode
                        ? "text-zinc-500"
                        : "text-zinc-400"
                        }`}
                >
                    selected projects
                </p>

                <div className="mt-10 grid gap-8 sm:grid-cols-2">

                    {projects.map((project) => (
                        <button
                            key={project.title}
                            onClick={() =>
                                setSelectedProject(project)
                            }
                            className={`group overflow-hidden rounded-3xl border text-left transition duration-300 hover:-translate-y-1 ${darkMode
                                ? "border-zinc-800 bg-zinc-950 hover:border-zinc-700"
                                : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-xl"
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
                            <div className="p-6">

                                <div className="flex items-start justify-between gap-4">

                                    <h3 className="text-lg font-semibold leading-snug">
                                        {project.title}
                                    </h3>

                                    <span
                                        className={`shrink-0 text-sm ${darkMode
                                            ? "text-zinc-500"
                                            : "text-zinc-400"
                                            }`}
                                    >
                                        {project.year}
                                    </span>

                                </div>

                                <p
                                    className={`mt-4 line-clamp-2 text-sm leading-7 ${darkMode
                                        ? "text-zinc-400"
                                        : "text-zinc-600"
                                        }`}
                                >
                                    {project.description}
                                </p>


                                {/* STACK */}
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
                                        <span
                                            className={`rounded-full border px-3 py-1 text-xs ${darkMode
                                                ? "border-zinc-700 text-zinc-500"
                                                : "border-zinc-200 text-zinc-500"
                                                }`}
                                        >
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

            {/* MODAL */}
            {selectedProject && (
                <div
                    onClick={() =>
                        setSelectedProject(null)
                    }
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
                >

                    <div
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                        className={`modal-scroll max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] shadow-2xl transition-colors ${darkMode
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
                        <div className="p-8 sm:p-10 md:p-14">

                            {/* HEADER */}
                            <div className="flex items-start justify-between gap-5">

                                <div>

                                    <h3
                                        className={`max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl ${darkMode
                                            ? "text-white"
                                            : "text-zinc-900"
                                            }`}
                                    >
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
                            <p
                                className={`mt-10 max-w-3xl text-lg leading-9 ${darkMode
                                    ? "text-zinc-300"
                                    : "text-zinc-600"
                                    }`}
                            >
                                {selectedProject.description}
                            </p>

                            {/* DEMO VIDEO */}
                            {selectedProject.video && (
                                <div className="mt-10">

                                    <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                                        Demo
                                    </p>

                                    <div className="mt-5 overflow-hidden rounded-3xl border border-zinc-200">

                                        <div className="aspect-video">

                                            <iframe
                                                src={selectedProject.video}
                                                title={`${selectedProject.title} Demo`}
                                                className="h-full w-full"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                allowFullScreen
                                            />

                                        </div>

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
                            <div
                                className={`mt-10 rounded-3xl border p-6 ${darkMode
                                    ? "border-zinc-800 bg-zinc-900"
                                    : "border-zinc-200 bg-zinc-50"
                                    }`}
                            >

                                <p
                                    className={`text-sm ${darkMode
                                        ? "text-zinc-500"
                                        : "text-zinc-400"
                                        }`}
                                >
                                    Impact
                                </p>

                                <p
                                    className={`mt-4 max-w-3xl leading-8 ${darkMode
                                        ? "text-zinc-300"
                                        : "text-zinc-700"
                                        }`}
                                >
                                    {selectedProject.impact}
                                </p>

                            </div>

                            {/* ACTIONS */}
                            <div className="mt-10 flex flex-wrap items-center gap-6">

                                {selectedProject.actions.map(
                                    (action) => {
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
                                    }
                                )}

                            </div>

                        </div>

                    </div>

                </div>
            )}
        </>
    )
}
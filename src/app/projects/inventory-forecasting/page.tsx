"use client"

import { useEffect, useState } from "react"

import {
    ArrowLeft,
    ArrowUpRight,
    BrainCircuit,
    Database,
    LineChart,
    Workflow,
} from "lucide-react"

import ThemeToggle from "@/components/theme-toggle"

const stacks = [
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Forecasting",
    "SES",
    "Holt",
    "Holt-Winters",
]

const overviewItems = [
    {
        icon: LineChart,

        title: "Forecast Analytics",

        description:
            "Inventory forecasting platform using historical stock consumption data for predictive analysis.",
    },

    {
        icon: BrainCircuit,

        title: "Time-Series Processing",

        description:
            "SES, Holt, and Holt-Winters models for comparative forecasting and trend evaluation.",
    },
]

const diagrams = [
    {
        title: "Architecture Diagram",

        image:
            "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/uml/forecast/architecture-diagram.webp",
    },

    {
        title: "Forecast API Sequence",

        image:
            "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/uml/forecast/sequence-diagram.webp",
    },

    {
        title: "Use Case Diagram",

        image:
            "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/uml/forecast/useCase-diagram.webp",
    },

    {
        title: "Entity Relationship Diagram",

        image:
            "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/uml/forecast/entityRelationship-diagram.webp",
    },

    {
        title: "Activity Diagram",

        image:
            "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/uml/forecast/activity-diagram.webp",
    },
]

const engineering = [
    "SES · Stable forecasting without seasonal patterns",
    "Holt · Linear trend forecasting analysis",
    "Holt-Winters · Seasonal forecasting support",
    "MAE · MAPE · RMSE for prediction evaluation",
]

const improvements = [
    "Advanced forecasting models",
    "Interactive analytics dashboard",
    "Automated parameter tuning",
    "Forecast history tracking",
]

export default function ForecastStudyPage() {
    const [darkMode, setDarkMode] =
        useState(false)

    const [mounted, setMounted] =
        useState(false)

    useEffect(() => {
        const storedTheme =
            localStorage.getItem("theme")

        if (storedTheme === "dark") {
            setDarkMode(true)
        }

        setMounted(true)
    }, [])

    if (!mounted) return null

    const cardClass = darkMode
        ? "rounded-[2rem] border border-zinc-800 bg-zinc-950"
        : "rounded-[2rem] border border-zinc-200 bg-white"

    const mutedText = darkMode
        ? "text-zinc-400"
        : "text-zinc-500"

    const subtleText = darkMode
        ? "text-zinc-500"
        : "text-zinc-400"

    return (
        <main
            className={`min-h-screen transition-colors duration-300 ${darkMode
                ? "bg-[#050505] text-white"
                : "bg-[#fafaf8] text-zinc-900"
                }`}
        >
            <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

                {/* NAVBAR */}
                <header className="flex items-center justify-between">

                    <a
                        href="/"
                        className={`font-mono text-lg font-semibold sm:text-xl ${darkMode
                            ? "text-zinc-200"
                            : "text-green-600"
                            }`}
                    >
                        ~/akhsya
                    </a>

                    <ThemeToggle
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                    />

                </header>

                {/* BACK */}
                <div className="mt-10">

                    <a
                        href="/"
                        className={`inline-flex items-center gap-2 text-sm transition ${darkMode
                            ? "text-zinc-500 hover:text-white"
                            : "text-zinc-500 hover:text-black"
                            }`}
                    >
                        <ArrowLeft size={16} />
                        Back
                    </a>

                </div>

                {/* HERO */}
                <section className="space-y-10 pt-16 sm:pt-24">

                    <div className="space-y-6">

                        <p
                            className={`text-sm uppercase tracking-[0.3em] ${subtleText}`}
                        >
                            Case Study
                        </p>

                        <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                            KulinaStock Forecast System
                        </h1>

                        <p
                            className={`max-w-3xl text-lg leading-8 sm:text-xl sm:leading-9 ${mutedText}`}
                        >
                            Forecasting platform designed
                            to analyze historical inventory
                            usage using SES, Holt, and
                            Holt-Winters prediction models.
                        </p>

                    </div>

                    {/* STACK */}
                    <div className="flex flex-wrap gap-3">

                        {stacks.map((item) => (
                            <div
                                key={item}
                                className={`rounded-full border px-4 py-2 text-sm ${darkMode
                                    ? "border-zinc-800 bg-zinc-950 text-zinc-300"
                                    : "border-zinc-200 bg-white text-zinc-700"
                                    }`}
                            >
                                {item}
                            </div>
                        ))}

                    </div>

                    {/* HERO IMAGE */}
                    <div
                        className={`overflow-hidden rounded-[2rem] border ${darkMode
                            ? "border-zinc-800 bg-zinc-950"
                            : "border-zinc-200 bg-white"
                            }`}
                    >
                        <img
                            src="https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/img/inventory-forecasting-cover.webp"
                            alt="Forecast System"
                            className="aspect-[16/10] w-full object-cover sm:aspect-[16/8]"
                        />
                    </div>

                </section>

                {/* OVERVIEW */}
                <section className="space-y-8 pt-20 sm:pt-28">

                    <div className="space-y-4">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            Overview
                        </p>

                        <h2 className="text-4xl font-bold tracking-tight">
                            Forecasting Foundation
                        </h2>

                    </div>

                    <div className="grid gap-4 md:grid-cols-2">

                        {overviewItems.map((item) => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={item.title}
                                    className={`${cardClass} p-6`}
                                >
                                    <Icon
                                        size={30}
                                        className={subtleText}
                                    />

                                    <h3 className="mt-6 text-2xl font-semibold">
                                        {item.title}
                                    </h3>

                                    <p
                                        className={`mt-4 leading-8 ${mutedText}`}
                                    >
                                        {item.description}
                                    </p>

                                </div>
                            )
                        })}

                    </div>

                </section>

                {/* IMPACT */}
                <section className="space-y-8 pt-20 sm:pt-28">

                    <div className="space-y-4">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            Impact
                        </p>

                        <h2 className="max-w-4xl text-4xl font-bold tracking-tight">
                            Forecasting Inventory &
                            Analytical Decision Support
                        </h2>

                    </div>

                    <div
                        className={`${cardClass} p-8 md:p-10`}
                    >
                        <p
                            className={`max-w-4xl text-lg leading-9 sm:text-xl sm:leading-10 ${darkMode
                                ? "text-zinc-300"
                                : "text-zinc-700"
                                }`}
                        >
                            Centralized inventory analysis,
                            forecasting calculation,
                            and prediction evaluation
                            into a single analytical platform.
                        </p>

                        <div className="mt-10 grid gap-6 sm:grid-cols-3">

                            <div>
                                <h3 className="text-3xl font-bold">
                                    Predictive
                                </h3>

                                <p
                                    className={`mt-3 leading-7 ${mutedText}`}
                                >
                                    Forecast future stock usage
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">
                                    Analytical
                                </h3>

                                <p
                                    className={`mt-3 leading-7 ${mutedText}`}
                                >
                                    Compare forecasting accuracy
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">
                                    Scalable
                                </h3>

                                <p
                                    className={`mt-3 leading-7 ${mutedText}`}
                                >
                                    Modular forecasting workflows
                                </p>
                            </div>

                        </div>

                    </div>

                </section>

                {/* SYSTEM DESIGN */}
                <section className="space-y-10 pt-20 sm:pt-28">

                    <div className="space-y-4">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            System Design
                        </p>

                        <h2 className="text-4xl font-bold tracking-tight">
                            Architecture & Technical Flows
                        </h2>

                        <p
                            className={`max-w-3xl text-lg leading-8 ${mutedText}`}
                        >
                            Forecasting architecture for
                            prediction processing,
                            persistence, API handling,
                            and analytical workflows.
                        </p>

                    </div>

                    {/* MAIN DIAGRAMS */}
                    <div className="grid gap-8 md:grid-cols-2">

                        {diagrams.slice(0, 2).map((item) => (
                            <div
                                key={item.title}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-3">

                                    <Workflow
                                        size={20}
                                        className={subtleText}
                                    />

                                    <h3 className="text-2xl font-semibold">
                                        {item.title}
                                    </h3>

                                </div>

                                <div
                                    className={`${cardClass} overflow-hidden p-4`}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full rounded-2xl"
                                    />
                                </div>

                            </div>
                        ))}

                    </div>

                    {/* OPTIONAL DIAGRAMS */}
                    <div className="space-y-5">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            Additional Diagrams
                        </p>

                        <div className="grid gap-6 sm:grid-cols-2">

                            {diagrams.slice(2).map((item) => (
                                <div
                                    key={item.title}
                                    className={`${cardClass} overflow-hidden p-4`}
                                >
                                    <p className="mb-4 text-lg font-semibold">
                                        {item.title}
                                    </p>

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="rounded-2xl"
                                    />
                                </div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* ENGINEERING */}
                <section className="space-y-8 pt-20 sm:pt-28">

                    <div className="space-y-4">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            Engineering Decisions
                        </p>

                        <h2 className="text-4xl font-bold tracking-tight">
                            Forecasting Strategy
                        </h2>

                    </div>

                    <div
                        className={`${cardClass} p-8`}
                    >
                        <div className="space-y-5">

                            {engineering.map((item) => (
                                <div
                                    key={item}
                                    className={`border-b pb-5 last:border-none last:pb-0 ${darkMode
                                        ? "border-zinc-800"
                                        : "border-zinc-200"
                                        }`}
                                >
                                    <p
                                        className={`text-lg ${mutedText}`}
                                    >
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* FUTURE */}
                <section className="space-y-8 pt-20 sm:pt-28">

                    <div className="space-y-4">

                        <p
                            className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                        >
                            Future Improvements
                        </p>

                        <h2 className="text-4xl font-bold tracking-tight">
                            Scalability & Optimization
                        </h2>

                    </div>

                    <div
                        className={`${cardClass} p-8`}
                    >
                        <div className="grid gap-5 sm:grid-cols-2">

                            {improvements.map((item) => (
                                <div
                                    key={item}
                                    className={`rounded-2xl border px-5 py-4 ${darkMode
                                        ? "border-zinc-800 bg-black"
                                        : "border-zinc-200 bg-zinc-50"
                                        }`}
                                >
                                    <p
                                        className={`leading-7 ${mutedText}`}
                                    >
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* FOOTER */}
                <section className="border-t border-white/10 pb-10 pt-10 mt-20 sm:mt-28">

                    <div className="flex flex-wrap items-center justify-between gap-6">

                        <div>

                            <p
                                className={`text-sm uppercase tracking-[0.2em] ${subtleText}`}
                            >
                                Project
                            </p>

                            <h3 className="mt-3 text-2xl font-semibold">
                                KulinaStock Forecast System
                            </h3>

                        </div>

                        {/* <a
                            href="#"
                            target="_blank"
                            className={`group inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition ${darkMode
                                ? "border-zinc-800 bg-zinc-950 hover:bg-zinc-900"
                                : "border-zinc-200 bg-white hover:bg-zinc-100"
                                }`}
                        >
                            View Project

                            <ArrowUpRight
                                size={16}
                                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />

                        </a> */}

                    </div>

                </section>

            </div>
        </main>
    )
}
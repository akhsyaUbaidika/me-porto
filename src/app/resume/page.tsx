
"use client"

import { useEffect, useState } from "react"
import { ArrowDownToLine, ArrowLeft, ExternalLink } from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"

const PDF_URL =
    "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/cv/CV%20AKHSYA%20UBAIDIKA%20ELGHOZI%20(1).pdf"

const DOWNLOAD_URL =
    "https://fdrpzuulgsjcdscsyzgu.supabase.co/storage/v1/object/public/cv/CV%20AKHSYA%20UBAIDIKA%20ELGHOZI%20(1).pdf?download=CV%20AKHSYA%20UBAIDIKA%20ELGHOZI.pdf"

export default function ResumePage() {
    const [darkMode, setDarkMode] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme")

        if (storedTheme === "dark") {
            setDarkMode(true)
        }

        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <main
            className={`min-h-screen transition-colors duration-300 ${darkMode
                ? "bg-[#050505] text-white"
                : "bg-[#f5f5f2] text-zinc-900"
                }`}
        >
            <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
                {/* Header */}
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

                {/* Page heading */}
                <section className="pt-10 sm:pt-14">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <a
                                href="/"
                                className={`inline-flex items-center gap-2 text-sm transition ${darkMode
                                    ? "text-zinc-500 hover:text-white"
                                    : "text-zinc-500 hover:text-black"
                                    }`}
                            >
                                <ArrowLeft size={16} />
                                Back to CV
                            </a>

                            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                                Resume
                            </h1>

                            <p
                                className={`mt-2 text-sm sm:text-base ${darkMode
                                    ? "text-zinc-500"
                                    : "text-zinc-500"
                                    }`}
                            >
                                Akhsya Ubaidika Elghozi
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href={PDF_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${darkMode
                                    ? "border-zinc-700 bg-zinc-950 text-zinc-200 hover:bg-zinc-900 hover:text-white"
                                    : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"
                                    }`}
                            >
                                <ExternalLink size={16} />
                                Open PDF
                            </a>

                            <a
                                href={DOWNLOAD_URL}
                                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${darkMode
                                    ? "border-white bg-white text-black hover:bg-zinc-200"
                                    : "border-black bg-black text-white hover:bg-zinc-800"
                                    }`}
                            >
                                <ArrowDownToLine size={16} />
                                Download PDF
                            </a>
                        </div>
                    </div>
                </section>

                {/* PDF viewer */}
                <section className="pt-8 sm:pt-10">
                    <div
                        className={`overflow-hidden rounded-2xl border shadow-sm ${darkMode
                            ? "border-zinc-800 bg-zinc-900"
                            : "border-zinc-200 bg-white"
                            }`}
                    >
                        <div className="flex items-center justify-between border-b px-4 py-3 sm:px-5">
                            <p
                                className={`text-xs font-medium uppercase tracking-[0.18em] ${darkMode
                                    ? "text-zinc-500"
                                    : "text-zinc-400"
                                    }`}
                            >
                                CV · PDF Preview
                            </p>

                            <span
                                className={`text-xs ${darkMode
                                    ? "text-zinc-600"
                                    : "text-zinc-400"
                                    }`}
                            >
                                cv.akhsya.cloud
                            </span>
                        </div>

                        <div className="bg-zinc-200 p-2 dark:bg-zinc-900 sm:p-4">
                            <iframe
                                src={PDF_URL}
                                title="Akhsya Ubaidika Elghozi Resume"
                                className="h-[78vh] min-h-[700px] w-full rounded-lg bg-white"
                            />
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="pb-8 pt-8">
                    <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-zinc-400">
                            Akhsya Ubaidika Elghozi
                        </p>

                        <a
                            href="/"
                            className={`transition ${darkMode
                                ? "text-zinc-500 hover:text-white"
                                : "text-zinc-400 hover:text-black"
                                }`}
                        >
                            cv.akhsya.cloud
                        </a>
                    </div>
                </footer>
            </div>
        </main>
    )
}
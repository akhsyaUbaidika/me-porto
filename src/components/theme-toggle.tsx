"use client"

type Props = {
    darkMode: boolean
    setDarkMode: (
        value: boolean
    ) => void
}

export default function ThemeToggle({
    darkMode,
    setDarkMode,
}: Props) {
    const toggleTheme = () => {
        const next = !darkMode

        setDarkMode(next)

        localStorage.setItem(
            "theme",
            next ? "dark" : "light"
        )
    }

    return (
        <button
            onClick={toggleTheme}
            className={`font-mono text-sm transition ${darkMode
                    ? "text-zinc-400 hover:text-white"
                    : "text-green-600 hover:opacity-70"
                }`}
        >
            [{darkMode ? "dark" : "light"}]
        </button>
    )
}
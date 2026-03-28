import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-inter)"],
                display: ["var(--font-montserrat)"],
            },
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                accent: "#00AEEF",
                gold: "#E6C27A",
                navy: "#0D1B2A",
            },
        },
    },
    plugins: [],
};
export default config;
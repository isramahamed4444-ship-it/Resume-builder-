// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class", // enable class-based dark mode
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563eb",
                secondary: "#4f46e5",
                accent: "#0d9488",
                "bg-light": "#f8fafc",
                "bg-dark": "#0a0a0a",
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                mono: [""],
            },
            boxShadow: {
                xs: "0 1px 2px rgba(0,0,0,0.05)",
                sm: "0 1px 3px rgba(0,0,0,0.1)",
                md: "0 4px 6px rgba(0,0,0,0.1)",
            },
        },
    },
    plugins: [],
};

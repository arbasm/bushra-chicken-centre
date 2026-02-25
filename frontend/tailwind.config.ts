import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#E11D48", // Rose 600
                    dark: "#BE123C", // Rose 700
                    light: "#FB7185", // Rose 400
                },
                secondary: {
                    DEFAULT: "#F59E0B", // Amber 500 (Gold accent)
                    dark: "#D97706",
                },
                accent: "#111827", // Very dark gray/black
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            borderRadius: {
                '3xl': '1.5rem',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
        },
    },
    plugins: [],
} satisfies Config;

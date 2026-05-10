import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#efdfbb',
          light: '#faf6eb',
          dark: '#e8d9b5',
        },
        'yellow-light': '#f7e6a9',
        wine: {
          DEFAULT: '#722f37',
          light: '#8b4049',
          dark: '#5c252c',
        },
        gold: {
          DEFAULT: '#c9a86c',
          light: '#d4b87a',
        },
      },
      fontFamily: {
        sans: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'Style Script', 'cursive'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

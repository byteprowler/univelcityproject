/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#6D28D9",
          hover: "#5B21B6",
          light: "#8B5CF6",
          muted: "rgba(109, 40, 217, 0.08)",
        },
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        "ink-subtle": "var(--ink-subtle)",
        hairline: "var(--hairline)",
      },
      backgroundImage: {
        light: 'url("/media/bg-light.jpg")',
      },
      maxWidth: {
        prose: "68ch",
        editorial: "82rem",
      },
    },
  },
  plugins: [],
};

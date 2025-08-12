/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // jika kamu pakai HTML langsung
    "./client/**/*.{js,ts,jsx,tsx}", // kalau kamu pakai React
    "./src/**/*.{js,ts,jsx,tsx}",    // kalau foldermu 'src'
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        accent: "hsl(var(--accent))",
        input: "hsl(var(--input))",
        destructive: "hsl(var(--destructive))",
        ring: "hsl(var(--ring))",
        card: "hsl(var(--card))",
        popover: "hsl(var(--popover))",
        muted: "hsl(var(--muted))",
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
        cultural: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: "var(--radius)",
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

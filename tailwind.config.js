/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#020617', // slate-950
          card: '#0f172a', // slate-900
        },
        primary: {
          DEFAULT: '#6366f1', // indigo-500
          hover: '#4f46e5', // indigo-600
          light: '#818cf8', // indigo-400
        },
        accent: {
          DEFAULT: '#34d399', // emerald-400
          dark: '#10b981', // emerald-500
        },
        text: {
          primary: '#f8fafc', // slate-50
          secondary: '#cbd5e1', // slate-300
          muted: '#64748b', // slate-500
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Monaco', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

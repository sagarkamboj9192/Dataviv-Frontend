/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',           // ← Add this line (most common & reliable fix)
  // or for Tailwind v4 some people prefer:
  // darkMode: ['selector', '.dark'],

  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    // ... your paths
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
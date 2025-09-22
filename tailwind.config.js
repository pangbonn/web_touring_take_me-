module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
        theme: {
          extend: {
            fontFamily: {
              'sarabun': ['Sarabun', 'sans-serif'],
            },
            colors: {
              'custom-dark': '#1E3A8A',
              'custom-light': '#E0F2FE',
              'custom-gray': '#3B82F6',
              'custom-green': '#60A5FA',
              'custom-brown': '#93C5FD',
            }
          },
        },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
}

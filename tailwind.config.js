// tailwind.config.js
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spotifyBlack: "#191414",
        spotifyGreen: "#1DB954",
        spotifyWhite: "#FFFFFF",
      },
    },
  },
  plugins: [],
};

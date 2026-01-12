module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        notosans: ['Noto Sans', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif']
      },
      colors:{
        purple: "#8d8fe3",
        darkpurple: "#5d5fb0",
        lightpurple: "#9a9ce6",
        darklightpurple: "#686abd"
      }
    },
  },
  plugins: [],
}


/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Palette: see docs/design_system.md. Petrol structures, saffron acts.
      colors: {
        ground: "#F1F5F4",
        wash: "#E3EDEC",
        mint: "#EDF1E3",
        sand: "#FBF0DC",
        surface: "#FFFFFF",
        ink: "#12262B",
        ink2: "#4A656B",
        petrol: { DEFAULT: "#14606B", deep: "#0D3A42" },
        teal: "#4FA3A8",
        mist: "#DCEBE8",
        olive: "#4F6A28",
        amber: "#B4600C",
        saffron: "#F0A81E",
      },
      fontFamily: {
        display: ["Fraunces Variable", "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Opacity steps the page uses beyond Tailwind's default scale.
      opacity: {
        12: "0.12",
        18: "0.18",
        92: "0.92",
        97: "0.97",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

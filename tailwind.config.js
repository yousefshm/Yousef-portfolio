module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: { heading: ["Space Grotesk", "sans-serif"], body: ["Inter", "sans-serif"] },
      colors: {
        sky: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b' },
        slate: { 300: '#d4d4d4', 400: '#a3a3a3', 800: '#262626', 900: '#171717' },
      },
      animation: {
        "spin-slow": "spin 15s linear infinite",
        "float": "float 4s ease-in-out infinite",
        "pulse-ring": "pulseRing 3s ease-out infinite",
        "blink": "blink 1s step-end infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
        pulseRing: { "0%": { transform: "scale(0.9)", opacity: "0.5" }, "100%": { transform: "scale(1.4)", opacity: "0" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
    },
  },
};

import type { Config } from "tailwindcss";

// Colour carries meaning on this site:
//   agent (cyan)  = an AI step       human (violet) = a person approves
//   signal (blue) = actions/links    everything else stays neutral navy.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0A1020",
        panel: "#10182B",
        raised: "#16203A",
        line: "#1E2942",
        fg: "#E6EBF5",
        mute: "#A3AEC4",
        dim: "#6F7C96",
        signal: { DEFAULT: "#4F8CFF", hover: "#6B9FFF" },
        agent: "#34D3E8",
        human: "#A08CF7",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;

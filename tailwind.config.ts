import type { Config } from "tailwindcss";

// Colours are CSS variables (see globals.css) so one set of classes serves both themes.
// Meaning stays the same in light and dark:
//   agent (cyan)  = an AI step       human (violet) = a person approves
//   signal (blue) = actions/links    everything else is neutral.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: token("ink"),
        panel: token("panel"),
        raised: token("raised"),
        line: token("line"),
        fg: token("fg"),
        mute: token("mute"),
        dim: token("dim"),
        signal: { DEFAULT: token("signal"), hover: token("signal-hover") },
        agent: token("agent"),
        human: token("human"),
        danger: token("danger"),
      },
      maxWidth: {
        prose: "68ch",
      },
      boxShadow: {
        card: "0 1px 2px rgb(var(--shadow) / 0.06), 0 8px 24px -8px rgb(var(--shadow) / 0.12)",
        lift: "0 2px 4px rgb(var(--shadow) / 0.06), 0 18px 40px -12px rgb(var(--shadow) / 0.22)",
      },
    },
  },
  plugins: [],
};
export default config;

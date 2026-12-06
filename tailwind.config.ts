import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { charcoal: "#151613", ember: "#ef6a32", sand: "#f2eee5" } } }, plugins: [] };
export default config;
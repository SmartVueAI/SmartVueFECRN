import type { Config } from "tailwindcss";

export default {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				primary: {
					light: "#7C3AED",
					DEFAULT: "#7C3AED",
					dark: "#4B0082",
				},
				secondary: {
					light: "#FFFFFF",
					DEFAULT: "#D8D7D3",
					dark: "#D8D7D3",
				},
				// Custom colors for light/dark themes
				background: {
					light: "#ffffff",
					dark: "#121212",
				},
				surface: {
					light: "#f9fafb",
					dark: "#1e1e1e",
				},
				text: {
					light: "#111827",
					dark: "#f3f4f6",
				},
			},
			fontFamily: {
				sans: ["Poppins", "serif"],
			},
		},
	},
	plugins: [],
} satisfies Config;

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./src/app/**/*.{js,ts,jsx,tsx}',
		'./src/components/**/*.{js,ts,jsx,tsx}',
		'./src/containers/**/*.{js,ts,jsx,tsx}',
	],
	plugins: [],
	theme: {
		zIndex: {
			auto: 'auto',
			0: '0',
			10: '10',
			20: '20',
			30: '30',
			40: '40',
			50: '50',
		},
		extend: {
			colors: {
				primary: {
					DEFAULT: "#2563EB",
					hover: "#1D4ED8",
					soft: "#DBEAFE",
				},
				secondary: {
					DEFAULT: "#1F2937",
					light: "#374151",
				},
				accent: {
					DEFAULT: "#22C55E",
					hover: "#16A34A",
				},
				neutral: {
					light: "#F9FAFB",
					soft: "#F3F4F6",
					divider: "#E5E7EB",
					text: "#4B5563",
					muted: "#6B7280",
				},
			},
			fontFamily: {
				'sans': ['Inter', 'sans-serif'],
			},
		}
	},
}


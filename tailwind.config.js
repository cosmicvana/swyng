/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {
			animation: {
				"swipe-right": "swipe-right 0.4s forwards",
				"swipe-left": "swipe-left 0.4s forwards",
				dance: "dance 3s ease-in-out infinite",
				"story-progress": "story-progress 5s linear forwards",
			},
			keyframes: {
				"swipe-right": {
					"0%": { transform: "translateX(0) rotate(0)", opacity: "1" },
					"100%": {
						transform: "translateX(200px) rotate(15deg)",
						opacity: "0",
					},
				},
				"swipe-left": {
					"0%": { transform: "translateX(0) rotate(0)", opacity: "1" },
					"100%": {
						transform: "translateX(-200px) rotate(-15deg)",
						opacity: "0",
					},
				},
				dance: {
					"0%, 100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(-5px)" },
				},
				"story-progress": {
					from: { width: "0%" },
					to: { width: "100%" },
				},
			},
		},
	},
	plugins: [],
};

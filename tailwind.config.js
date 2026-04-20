/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#F59E0B", // Amber 500
                secondary: "#D97706", // Amber 600
                accent: "#FBBF24", // Amber 400
                dark: "#000000",
                "dark-lighter": "#0A0A0A",
                "dark-card": "rgba(255, 255, 255, 0.03)",
                "amber-glow": "rgba(245, 158, 11, 0.4)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'amber-gradient': 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 50%, #D97706 100%)',
                'dark-gradient': 'linear-gradient(180deg, #000000 0%, #0A0A0A 100%)',
            },
            boxShadow: {
                'amber-xl': '0 20px 25px -5px rgba(245, 158, 11, 0.1), 0 8px 10px -6px rgba(245, 158, 11, 0.1)',
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            }
        },
    },
    plugins: [],
}

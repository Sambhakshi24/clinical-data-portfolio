import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#05050A',
                foreground: '#E0E0E0',
                card: {
                    DEFAULT: '#0F0F16',
                    foreground: '#E0E0E0'
                },
                popover: {
                    DEFAULT: '#0F0F16',
                    foreground: '#E0E0E0'
                },
                primary: {
                    DEFAULT: '#00F0FF', // Cyan
                    foreground: '#05050A'
                },
                secondary: {
                    DEFAULT: '#7000FF', // Violet
                    foreground: '#E0E0E0'
                },
                muted: {
                    DEFAULT: '#0F0F16',
                    foreground: '#6B6B7B'
                },
                accent: {
                    DEFAULT: '#0F0F16',
                    foreground: '#00F0FF'
                },
                success: '#00FF9D',
                alert: '#FF0055',
                destructive: {
                    DEFAULT: '#FF0055',
                    foreground: '#E0E0E0'
                },
                border: '#2A2A3A',
                input: '#1A1A24',
                ring: '#00F0FF',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Space Grotesk', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#0b0c0e',
          900: '#121418',
          800: '#1a1d24',
          700: '#252932',
          600: '#333845',
        },
        racing: {
          red: '#e10600',
          redGlow: 'rgba(225, 6, 0, 0.4)',
          amber: '#ffb703',
          green: '#10b981',
          cyan: '#06b6d4',
        },
        telemetry: {
          light: '#f8fafc',
          muted: '#94a3b8',
          dark: '#475569',
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'carbon-pattern': "radial-gradient(rgba(225, 6, 0, 0.08) 1px, transparent 0)",
        'grid-pattern': "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
      animation: {
        'scanline': 'scanline 8s linear infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}

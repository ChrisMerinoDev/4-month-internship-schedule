/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand-inspired palette
        // Stripe-style indigo/violet primary
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        // Vercel/Linear-inspired near-black surfaces
        ink: {
          950: '#070710',
          900: '#0b0b14',
          850: '#10101c',
          800: '#161624',
          700: '#1f1f30',
          600: '#2a2a3d',
          500: '#3a3a52',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.10) 50%, rgba(217,70,239,0.05) 100%)',
        'page-glow': 'radial-gradient(1200px circle at 0% 0%, rgba(99,102,241,0.10), transparent 50%), radial-gradient(900px circle at 100% 0%, rgba(217,70,239,0.06), transparent 45%)',
      },
      boxShadow: {
        'glow-brand': '0 0 0 1px rgba(99,102,241,0.25), 0 8px 40px -8px rgba(99,102,241,0.45)',
        'glow-emerald': '0 0 0 1px rgba(16,185,129,0.25), 0 8px 40px -8px rgba(16,185,129,0.4)',
        'glow-rose':   '0 0 0 1px rgba(244,63,94,0.25), 0 8px 40px -8px rgba(244,63,94,0.4)',
      },
    },
  },
  plugins: [],
};

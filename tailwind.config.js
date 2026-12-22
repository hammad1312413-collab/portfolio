/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme
        'dark-bg':       '#0a0f1e',
        'dark-surface':  '#0d1526',
        'dark-card':     '#111d35',
        'dark-border':   '#1e3a5f',
        'dark-text':     '#f0f4ff',
        'dark-muted':    '#7a90b8',
        // Light theme
        'light-bg':      '#f0f4ff',
        'light-surface': '#ffffff',
        'light-card':    '#f8faff',
        'light-border':  '#d0dff5',
        'light-text':    '#0a0f1e',
        'light-muted':   '#4a6080',
        // Accent - Blue
        'gold':          '#3b82f6',
        'gold-dark':     '#2563eb',
        'gold-light':    '#60a5fa',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease-out',
        'slide-up':   'slideUp 0.6s ease-out',
        'float':      'float 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(245,166,35,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(245,166,35,0.6)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f5a623, #ffc94d)',
        'dark-gradient': 'linear-gradient(135deg, #0d0d0d, #1c1c1c)',
      },
    },
  },
  plugins: [],
}

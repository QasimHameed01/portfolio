export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0a0f0d',
          900: '#0d1512',
          800: '#111c18',
          700: '#1a2a24',
          600: '#25382f',
        },
        emerald: {
          accent: '#34d399',
        },
      },
    },
  },
}

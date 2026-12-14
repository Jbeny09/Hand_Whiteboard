export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
    colors: { ink: { 950: '#0a0c10', 900: '#10131a', 800: '#171b24', 700: '#222735' }, accent: '#5b8cff' },
  } },
  plugins: [],
}

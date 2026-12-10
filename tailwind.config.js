/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,ts,js}'],
  theme: {
    extend: {
      colors: {
        'surface-pitch': '#05070b',
        'surface-dim': '#0a0e15',
        surface: '#0f131b',
        'surface-container': '#181c23',
        'surface-container-high': '#262a32',
        'surface-container-highest': '#31353d',
        'primary-container': '#00ffb2',
        'primary-fixed': '#47ffb8',
        'primary-fixed-dim': '#00e29d',
        'secondary-container': '#00d2ff',
        secondary: '#a5e7ff',
        tertiary: '#387bff',
        'on-surface': '#dfe2ed',
        'on-surface-variant': '#b9cbbe',
        outline: '#83958a',
        'outline-variant': '#3a4a41'
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette taken from the main branch site: navy + steel blue on warm off-white
        orange: { 50:'#EEF4F8',100:'#DCE8F0',200:'#BBD2E1',300:'#8FB4CB',400:'#5E92B3',500:'#4682A9',600:'#40799D',700:'#3B6F90',800:'#1F3E51',900:'#163447',950:'#0B1D26' },
        amber:  { 50:'#EEF4F8',100:'#DCE8F0',200:'#BBD2E1',300:'#8FB4CB',400:'#5E92B3',500:'#4682A9',600:'#40799D',700:'#3B6F90',800:'#1F3E51',900:'#163447',950:'#0B1D26' },
        slate:  { 50:'#F3F2EE',100:'#EFEEEA',200:'#DFDFD7',300:'#C5C7C0',400:'#9CA7AB',500:'#646668',600:'#4F5A60',700:'#36444C',800:'#1F3E51',900:'#0B1D26',950:'#050E13' },
        blue:   { 500:'#4682A9',600:'#3B6F90',700:'#1F3E51' },
        portfolio: {
          bg: '#FFFFFF',
          canvas: '#F8FAFC',
          card: '#FFFFFF',
          subtle: '#F1F5F9',
          border: '#E2E8F0',
          text: '#646668',
          'text-dark': '#0F172A',
          'text-navy': '#1E293B',
          'text-muted': '#94A3B8',
          accent: '#2563EB',
          'accent-hover': '#1D4ED8',
          'accent-light': '#EFF6FF',
          amber: '#F59E0B'
        }
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'float': '0 20px 35px -10px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'card-hover': '0 25px 50px -12px rgba(37, 99, 235, 0.12)'
      }
    }
  },
  plugins: []
};

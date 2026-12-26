/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { creme: '#FAF8F5', nuit: '#14213D', action: '#0F4FB5', ok: '#157A35', non: '#C62828' },
      fontFamily: { sans: ['Atkinson', 'Arial', 'sans-serif'] },
    },
  },
};

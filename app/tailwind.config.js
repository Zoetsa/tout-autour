/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cobalt: { DEFAULT: '#2547C7', deep: '#1A3399', soft: '#DCE3FA' },
        butter: { DEFAULT: '#F6D66B', soft: '#FBEDBC' },
        tomato: { DEFAULT: '#F16A52', deep: '#C9432C' },
        cream: { DEFAULT: '#F8F3E8', deep: '#EFE6D3' },
        sage: { DEFAULT: '#A8C5A0', deep: '#5E8456' },
        charcoal: { DEFAULT: '#252525', soft: '#5B5852' },
        paper: 'rgb(var(--paper) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Archivo', 'Arial Black', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        print: '0 1px 2px rgb(0 0 0 / .05), 0 8px 24px -12px rgb(0 0 0 / .22)',
        'print-lg': '0 2px 4px rgb(0 0 0 / .04), 0 24px 48px -20px rgb(0 0 0 / .32)',
        float: '0 10px 30px -8px rgb(37 71 199 / .45)',
      },
      borderRadius: { app: '22px' },
      keyframes: {
        wobble: { '0%,100%': { transform: 'rotate(-2deg)' }, '50%': { transform: 'rotate(2deg)' } },
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        sheet: { from: { transform: 'translateY(40px)', opacity: '0' }, to: { transform: 'none', opacity: '1' } },
        pop: { '0%': { transform: 'translate(-50%,-50%) scale(.4)', opacity: '0' }, '100%': { transform: 'translate(-50%,-50%) scale(1)', opacity: '1' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } },
      },
      animation: { wobble: 'wobble 2.4s ease-in-out infinite', rise: 'rise .45s cubic-bezier(.2,.8,.2,1) both', scan: 'scan 1.8s linear infinite', sheet: 'sheet .45s cubic-bezier(.2,.8,.2,1) both', pop: 'pop .35s cubic-bezier(.2,1.4,.4,1) both' },
    },
  },
  plugins: [],
}

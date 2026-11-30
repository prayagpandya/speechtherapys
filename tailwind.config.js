export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F7FBFE',
          100: '#EAF6FC',
          200: '#B5DDF0',
          300: '#80C6E6',
          400: '#36A0D8',
          500: '#075A9C',
          600: '#064A82',
          700: '#075A9C',
          800: '#18334D',
          900: '#102638',
        },
        accent: {
          50: '#FFF2F8',
          100: '#FDE3EF',
          200: '#F8C0D9',
          300: '#F4A1C9',
          400: '#F05AA5',
          500: '#E6007E',
          600: '#C9006D',
          700: '#A30058',
        },
        copy: {
          primary: '#18334D',
          secondary: '#61758A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        panel: '20px',
      },
      boxShadow: {
        soft: '0 8px 24px -16px rgba(7, 90, 156, 0.22)',
        lift: '0 14px 36px -22px rgba(7, 90, 156, 0.28)',
        ring: '0 0 0 1px rgba(7, 90, 156, 0.08)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}

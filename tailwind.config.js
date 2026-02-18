module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      // Used to override main styles
      xxs: '1px',
      xs: '370px',
      xsm: '440px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2500px',
    },
    extend: {
      spacing: {
        18: '72px',
      },
      transitionDuration: {
        DEFAULT: '300ms',
        1500: '1500ms',
        2000: '2000ms',
        2500: '2500ms',
      },
      borderColor: {
        DEFAULT: '#DCDBDB',
      },
      boxShadow: {
        cart: '0px 4px 7px 0px rgba(0, 0, 0, 0.25);',
      },
      colors: {
        primary: '#FF694D',
        secondary: '#2E2E2E',
        'mid-grey': '#939393',
        'dark-grey': '#242424',
        'icon-grey': '#B9B9B9',
        'light-grey': '#DCDBDB',
        'extra-light-grey': '#F5F5F5',
        cream: '#FFF7EC',
        // Tag colours
        new: '#7B61FF',
        'best-seller': '#00C2CE',
        'sold-out': '#DD4D4D',
        'low-stock': '#FFA361',
        // Prev site
        peach: '#FFC9A0',
        red: '#900',
        'form-grey': '#707070',
      },
    },
    fontFamily: {
      sans: ["'PP Mori'", 'sans-serif'],
    },
  },
}

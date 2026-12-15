/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        'obsidian-ink': '#191919', 'champagne-gold': '#B58A58', 'pure-white': '#FFFFFF',
        accent: '#B58A58', 'on-accent': '#191919', 'accent-deep': '#7C572A',
        'accent-tint': '#FFEEDF', 'surface-dark': '#171918', 'on-surface-dark': '#F7F6F2',
        'on-surface-dark-muted': '#C9C6BE', 'light-primary': '#191919', 'light-on-primary': '#FFFFFF',
        'light-surface': '#F7F6F2', 'light-on-surface': '#191919',
        'light-surface-container-low': '#F3F1E8', 'light-surface-container': '#FFFFFF',
        'light-on-surface-variant': '#5F5F58', 'light-outline': '#C9C6BE',
        'light-outline-variant': '#E5E2DA',
      },
      borderRadius: { DEFAULT: '8px', sm: '4px', md: '12px', lg: '16px', full: '9999px' },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'], headline: ['Cormorant Garamond', 'serif'],
        title: ['Manrope', 'sans-serif'], body: ['Manrope', 'sans-serif'], label: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['64px', { lineHeight: '68px', letterSpacing: '-1px', fontWeight: '500' }],
        'display-xl-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '500' }],
        'display-lg': ['48px', { lineHeight: '54px', letterSpacing: '-0.5px', fontWeight: '500' }],
        'display-lg-mobile': ['30px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '500' }],
        'headline-lg': ['36px', { lineHeight: '42px', fontWeight: '600' }],
        'headline-md': ['28px', { lineHeight: '34px', fontWeight: '600' }],
        'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '26px' }], 'body-md': ['14px', { lineHeight: '22px' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.6px', fontWeight: '600' }],
      },
      transitionDuration: { 'state-change': '150ms', 'surface-enter': '350ms', 'media-zoom': '500ms' },
      transitionTimingFunction: {
        'surface-enter': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'media-zoom': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
};
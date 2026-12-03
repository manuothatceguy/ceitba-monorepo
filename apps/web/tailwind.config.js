/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // These are the student redesign values from docs/adr/0005-student-visual-system.md and apps/web/DESIGN.md. I kept the old names so every screen picks up the new values at once, and the surface tickets move screens to the new names
        primary: {
          DEFAULT: '#1A3C6E',
          50:  '#EEF2F8',
          100: '#C9D5E6',
          200: '#C9D5E6',
          300: '#93A9C9',
          400: '#5E7CAA',
          500: '#1A3C6E',
          600: '#34588C',
          700: '#1A3C6E',
          800: '#1A3C6E',
          900: '#132B4F', // I derived this step so tinted fills stay visible on the dark sheet
        },
        // Amber is not a brand color, so accent now resolves to the blue ramp. Old call sites stay readable until their surface ticket removes them
        accent: {
          DEFAULT: '#34588C',
          50:  '#EEF2F8',
          100: '#C9D5E6',
          200: '#C9D5E6',
          300: '#93A9C9',
          400: '#34588C',
          500: '#34588C',
          600: '#1A3C6E',
          700: '#1A3C6E',
          800: '#1A3C6E',
          900: '#132B4F',
        },
        navy: '#0F1F38',
        ramp: {
          1: '#34588C',
          2: '#5E7CAA',
          3: '#93A9C9',
          4: '#C9D5E6',
          5: '#EEF2F8',
        },
        // Red marks a conflict or an error and green marks approved or unlocked. They are never decoration
        danger: { DEFAULT: '#B3311A', soft: '#FBEFEC', night: '#F08A76' },
        success: { DEFAULT: '#1E7A4C', soft: '#E8F3EC', night: '#6FCF9B' },
        surface: '#FFFFFF',
        ink: {
          primary:   '#0F1F38',
          secondary: '#556173',
        },
        border: '#DCE2EB',
        // In the dark theme the navy board goes darker and the white sheet becomes navy. The values match the html.dark base styles in src/index.css
        night: {
          bg:      '#07101E', // board and page background
          raised:  '#0B1729', // alternate section background
          surface: '#0F1F38', // the sheet: cards, inputs, menus, modals
          border:  '#26405F',
          muted:   '#9AA8BC', // secondary text
          text:    '#EEF2F8', // primary text
          navy:    '#0F1F38',
          primary: '#C9D5E6', // links and active marks on the dark sheet
        },
        // Scheduler calendar grid: one color per subject.
        subject_color_1:  'rgba(179, 229, 252, 0.75)',
        subject_color_2:  'rgba(225, 190, 231, 0.75)',
        subject_color_3:  'rgba(200, 230, 201, 0.75)',
        subject_color_4:  'rgba(255, 224, 178, 0.75)',
        subject_color_5:  'rgba(248, 187, 208, 0.75)',
        subject_color_6:  'rgba(178, 235, 242, 0.75)',
        subject_color_7:  'rgba(209, 196, 233, 0.75)',
        subject_color_8:  'rgba(220, 237, 200, 0.75)',
        subject_color_9:  'rgba(178, 223, 219, 0.75)',
        subject_color_10: 'rgba(255, 204, 188, 0.75)',
        'card-bg': 'var(--card-bg)',
        'page-bg': 'var(--page-bg)',
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body:    ['"Archivo"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'body':    ['1rem',     { lineHeight: '1.6' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'label':   ['0.75rem',  { lineHeight: '1.4' }],
        'h5': ['1.0625rem', { lineHeight: '1.3',  fontWeight: '800' }],
        'h4': ['1.375rem',  { lineHeight: '1.25', fontWeight: '800' }],
        'h3': ['1.75rem',   { lineHeight: '1.2',  fontWeight: '800' }],
        'h2': ['2.125rem',  { lineHeight: '1.15', fontWeight: '800' }],
        'h1': ['2.5rem',    { lineHeight: '1.1',  fontWeight: '800' }],
        'display': ['3rem', { lineHeight: '1.05', fontWeight: '800' }],
      },
      maxWidth: {
        content: '1120px',
      },
      spacing: {
        section:          '5rem',
        'section-mobile': '3rem',
      },
      boxShadow: {
        // Cards are flat now. Only things that float over the page (menus, popovers, toasts, dialogs) use overlay
        card:         'none',
        'card-hover': 'none',
        overlay:      '0 1px 2px rgba(15,31,56,0.08), 0 8px 24px rgba(15,31,56,0.16)',
      },
      borderRadius: {
        card: '0',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        shimmer:    'shimmer 1.4s infinite linear',
        'fade-in':  'fade-in 0.3s ease-out both',
        'slide-up': 'slide-up 0.4s ease-out both',
        'slide-in': 'slide-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
}

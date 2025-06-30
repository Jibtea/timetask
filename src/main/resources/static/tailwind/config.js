// src/main/resources/static/tailwind-config.js

tailwind.config = {
    theme: {
        extend: {
            colors: {
                // Global Theme
                'simple-sp': '#6FCF97',
                'fair-sp': '#56CCF2',
                'moderate-sp': '#F2C94C',
                'complex-sp': '#EB5757',

                'success-text': '#4DB278',
                'warning-text': '#E49F3A',
                'danger-text': '#ED4230',

                'success-bg': '#4DB2781A',   // 10% opacity
                'warning-bg': '#E49F3A1A',
                'danger-bg': '#ED42301A',

                // Light Theme
                'light-primary-white': '#FAFAFA',
                'light-secondary-white': '#FFFFFF',
                'light-primary-dark': '#36383A',
                'light-secondary-dark': '#616161',
                'light-divider-dark': '#D4D4D4',

                // Dark Theme
                'dark-primary-dark': '#27282D',
                'dark-secondary-dark': '#222327',
                'dark-primary-white': '#FAFAFA',
                'dark-secondary-white': '#ADADAD',
                'dark-divider-white': '#454545',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
                mono: ['Fira Code', 'monospace'],
            },
            fontSize: {
                'h1': ['clamp(1.5rem, 3.5vw, 2.5rem)', {
                    lineHeight: '100%',
                    fontWeight: '700',
                }],
                'h2': ['clamp(1.5rem, 3.5vw, 2.5rem)', {
                    lineHeight: '100%',
                    fontWeight: '600',
                }],
                'h3': ['clamp(1rem, 1.8vw, 1.25rem)', {
                    lineHeight: '100%',
                    fontWeight: '600',
                }],
                'h4': ['clamp(0.875rem, 1.5vw, 1rem)', {
                    lineHeight: '100%',
                    fontWeight: '600',
                }],
                'p1': ['clamp(0.875rem, 1.5vw, 1rem)', {
                    lineHeight: '100%',
                    fontWeight: '500',
                }],
                'p2': ['clamp(0.875rem, 1.5vw, 1rem)', {
                    lineHeight: '100%',
                    fontWeight: '400',
                }],
                'ui-label': ['clamp(0.625rem, 1vw, 0.75rem)', {
                    lineHeight: '100%',
                    fontWeight: '500',
                }],
            }
        }
    }
};

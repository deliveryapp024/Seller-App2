/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                // Primary theme - Seller App uses same cyan theme
                primary: '#06e0e0',
                'primary-dark': '#00bdc7',

                // Backgrounds
                'background-light': '#f5f8f8',
                'background-dark': '#1c1c21',
                'surface-dark': '#313137',
                'card-dark': '#162a2b',

                // Status colors
                'status-online': '#4ade80',
                'status-offline': '#ff5252',
                'status-busy': '#ffc107',

                // Order status
                'order-new': '#2196f3',
                'order-preparing': '#ff9800',
                'order-ready': '#4caf50',
                'order-picked': '#9c27b0',

                // UI elements
                glass: 'rgba(255, 255, 255, 0.05)',
                'glass-border': 'rgba(255, 255, 255, 0.1)',
                'success-bg': '#1e3a29',
                'success-text': '#4ade80',
                'error-bg': '#3a1e1e',
                'error-text': '#ff5252',

                // Text
                'text-secondary': '#A6A9AD',
                'border-dark': '#333538',
            },
            fontFamily: {
                display: ['SpaceGrotesk', 'sans-serif'],
                body: ['NotoSans', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: '0.25rem',
                lg: '0.5rem',
                xl: '0.75rem',
                '2xl': '1rem',
                full: '9999px',
            },
            boxShadow: {
                neon: '0 0 10px rgba(6, 224, 224, 0.3)',
                'neon-strong': '0 0 20px rgba(6, 224, 224, 0.5)',
            },
        },
    },
    plugins: [],
};

// Complete color palette for Light and Dark modes - Seller App

export const Colors = {
    dark: {
        // Backgrounds
        background: '#1c1c21',
        backgroundAlt: '#0f2223',
        surface: '#313137',
        surfaceAlt: 'rgba(26, 26, 26, 0.6)',
        card: '#162a2b',
        inputBg: 'rgba(26, 26, 26, 0.6)',

        // Primary & Accent
        primary: '#06e0e0',
        primaryDark: '#00bdc7',
        primaryMuted: 'rgba(6, 224, 224, 0.1)',
        accent: '#06e0e0',
        buttonText: '#000000',

        // Text
        text: '#ffffff',
        textSecondary: 'rgba(255,255,255,0.6)',
        textMuted: 'rgba(255,255,255,0.5)',
        textInverse: '#000000',

        // Borders
        border: 'rgba(255,255,255,0.1)',
        borderLight: 'rgba(255,255,255,0.05)',
        borderAccent: 'rgba(6, 224, 224, 0.3)',

        // Status Colors
        success: '#4ade80',
        successBg: 'rgba(74, 222, 128, 0.2)',
        error: '#ef4444',
        errorBg: 'rgba(185, 28, 28, 0.1)',
        warning: '#fbbf24',
        warningBg: 'rgba(251, 191, 36, 0.1)',
        info: '#06e0e0',
        infoBg: 'rgba(6, 224, 224, 0.1)',

        // Seller-specific Status
        online: '#4ade80',
        offline: '#ef4444',
        busy: '#fbbf24',

        // Order Status
        orderNew: '#2196f3',
        orderPreparing: '#ff9800',
        orderReady: '#4caf50',
        orderPicked: '#9c27b0',

        // Special
        overlay: 'rgba(0, 0, 0, 0.5)',
        shadow: '#000000',
        statusBar: '#1c1c21',
    },

    light: {
        // Backgrounds
        background: '#f5f8f8',
        backgroundAlt: '#e8f4f4',
        surface: '#ffffff',
        surfaceAlt: '#f9fafb',
        card: '#ffffff',
        inputBg: '#f3f4f6',

        // Primary & Accent
        primary: '#00bdc7',
        primaryDark: '#009da6',
        primaryMuted: 'rgba(0, 189, 199, 0.1)',
        accent: '#00bdc7',
        buttonText: '#ffffff',

        // Text
        text: '#1a1a2e',
        textSecondary: '#6b7280',
        textMuted: '#9ca3af',
        textInverse: '#ffffff',

        // Borders
        border: '#e5e7eb',
        borderLight: '#f3f4f6',
        borderAccent: 'rgba(0, 189, 199, 0.3)',

        // Status Colors
        success: '#16a34a',
        successBg: 'rgba(22, 163, 74, 0.1)',
        error: '#dc2626',
        errorBg: 'rgba(220, 38, 38, 0.1)',
        warning: '#d97706',
        warningBg: 'rgba(217, 119, 6, 0.1)',
        info: '#00bdc7',
        infoBg: 'rgba(0, 189, 199, 0.1)',

        // Seller-specific Status
        online: '#16a34a',
        offline: '#dc2626',
        busy: '#d97706',

        // Order Status
        orderNew: '#1976d2',
        orderPreparing: '#f57c00',
        orderReady: '#388e3c',
        orderPicked: '#7b1fa2',

        // Special
        overlay: 'rgba(0, 0, 0, 0.3)',
        shadow: '#d1d5db',
        statusBar: '#f5f8f8',
    },
};

// Type export for type-safety
export type ThemeColors = typeof Colors.dark;

import type { PaletteOptions } from '@mui/material/styles';

export const palette: PaletteOptions = {
    mode: 'light',
    primary: {
        main: '#2563eb',
        dark: '#1d4ed8',
        light: '#60a5fa',
        contrastText: '#ffffff',
    },
    secondary: {
        main: '#64748b',
        dark: '#475569',
        light: '#94a3b8',
        contrastText: '#ffffff',
    },
    success: { main: '#16a34a' },
    error: { main: '#dc2626' },
    warning: { main: '#d97706' },
    info: { main: '#0891b2' },
    background: {
        default: '#f8fafc',
        paper: '#ffffff',
    },
    text: {
        primary: '#1e293b',
        secondary: '#64748b',
    },
    divider: '#e2e8f0',
};
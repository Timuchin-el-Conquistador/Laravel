import type { Components, Theme } from '@mui/material/styles';

export const components: Components<Omit<Theme, 'components'>> = {
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: {
                borderRadius: 8,
                padding: '8px 16px',
            },
        },
    },

    MuiTextField: {
        defaultProps: {
            size: 'medium',
            variant: 'outlined',
        },
    },

    MuiPaper: {
        styleOverrides: {
            root: {
                backgroundImage: 'none',
            },
        },
    },
};
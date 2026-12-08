import { createTheme } from '@mui/material/styles';

// App-wide MUI theme with a light and a dark color scheme.
// Every MUI component reads its colors from the active scheme, so switching
// schemes restyles the whole app without touching any component.
const theme = createTheme({
    cssVariables: {
        // Switch schemes by putting a class on <html> (.light / .dark), so a toggle can control it.
        // Without this, MUI would only follow the operating system's light/dark setting.
        colorSchemeSelector: 'class',
    },
    colorSchemes: {
        light: {
            palette: {
                primary: { main: '#1565c0' },   // blue
                secondary: { main: '#00897b' }, // teal
                background: {
                    default: '#f4f6fb',         // page
                    paper: '#ffffff',           // cards
                },
            },
        },
        dark: {
            palette: {
                primary: { main: '#90caf9' },   // lighter blue: easier to read on dark backgrounds
                secondary: { main: '#80cbc4' },
                background: {
                    default: '#0f1720',
                    paper: '#17212c',
                },
            },
        },
    },
    shape: {
        borderRadius: 12, // rounder corners on cards, buttons and inputs
    },
    typography: {
        // The operating system's own UI font: looks native everywhere, nothing to download.
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        h4: { fontWeight: 700, letterSpacing: '-0.02em' },
        h6: { fontWeight: 600 },
        button: { textTransform: 'none', fontWeight: 600 }, // MUI buttons are UPPERCASE by default
    },
    // Component defaults: change how every Card (or Button...) looks, in one place.
    components: {
        MuiCard: {
            defaultProps: { variant: 'outlined' }, // a thin border instead of a drop shadow
        },
        MuiPaper: {
            styleOverrides: {
                // theme.vars holds the CSS variables, so the border color follows light/dark mode.
                outlined: ({ theme }) => ({ borderColor: theme.vars.palette.divider }),
            },
        },
        MuiTooltip: {
            defaultProps: { arrow: true },
        },
    },
});

export default theme;

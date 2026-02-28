/**
 * theme/index.js
 * Custom MUI v5 theme with dark & light modes.
 * Uses Inter font, neutral palette, single blue accent.
 */
import { createTheme } from '@mui/material/styles';

// ---------- Shared design tokens ----------
const shape   = { borderRadius: 8 };
const typography = {
  fontFamily: '"Inter", sans-serif',
  h1: { fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 },
  h2: { fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 },
  h3: { fontWeight: 600, letterSpacing: '-0.01em' },
  h4: { fontWeight: 600 },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
  body1: { lineHeight: 1.75 },
  body2: { lineHeight: 1.7 },
  button: {
    fontFamily: '"Inter", sans-serif',
    fontWeight: 600,
    textTransform: 'none',
    letterSpacing: 0,
  },
};

// ---------- Dark theme ----------
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#4f8ef7', contrastText: '#ffffff' },
    background: {
      default: '#111111',
      paper:   '#1f1f1f',
    },
    text: {
      primary:   '#e8e8e8',
      secondary: '#999999',
      disabled:  '#555555',
    },
    divider: '#2e2e2e',
  },
  shape,
  typography,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': { boxSizing: 'border-box' },
        html: { scrollBehavior: 'smooth' },
        body: { overflowX: 'hidden' },
        '::-webkit-scrollbar': { width: '4px' },
        '::-webkit-scrollbar-track': { background: '#111111' },
        '::-webkit-scrollbar-thumb': { background: '#2e2e2e', borderRadius: '4px' },
        a: { color: 'inherit', textDecoration: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 22px',
          fontSize: '0.875rem',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        contained: {
          '&:hover': { opacity: 0.88 },
        },
        outlined: {
          borderColor: '#2e2e2e',
          color: '#e8e8e8',
          '&:hover': {
            borderColor: '#555555',
            background: 'rgba(255,255,255,0.04)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid #2e2e2e',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid #2e2e2e',
          boxShadow: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '5px',
          height: '26px',
          fontSize: '0.72rem',
          fontWeight: 500,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: '#2e2e2e' },
            '&:hover fieldset': { borderColor: '#555555' },
            '&.Mui-focused fieldset': { borderColor: '#4f8ef7', borderWidth: '1px' },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: '#4f8ef7' },
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: '#2e2e2e' } },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: '8px' },
      },
    },
  },
});

// ---------- Light theme ----------
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563eb', contrastText: '#ffffff' },
    background: {
      default: '#ffffff',
      paper:   '#ffffff',
    },
    text: {
      primary:   '#111111',
      secondary: '#555555',
      disabled:  '#aaaaaa',
    },
    divider: '#e0e0e0',
  },
  shape,
  typography,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': { boxSizing: 'border-box' },
        html: { scrollBehavior: 'smooth' },
        body: { overflowX: 'hidden', background: '#ffffff' },
        '::-webkit-scrollbar': { width: '4px' },
        '::-webkit-scrollbar-track': { background: '#ffffff' },
        '::-webkit-scrollbar-thumb': { background: '#e0e0e0', borderRadius: '4px' },
        a: { color: 'inherit', textDecoration: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 22px',
          fontSize: '0.875rem',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        contained: { '&:hover': { opacity: 0.88 } },
        outlined: {
          borderColor: '#e0e0e0',
          color: '#111111',
          '&:hover': { borderColor: '#aaaaaa', background: 'rgba(0,0,0,0.03)' },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid #e0e0e0',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid #e0e0e0',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '5px',
          height: '26px',
          fontSize: '0.72rem',
          fontWeight: 500,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: '#e0e0e0' },
            '&:hover fieldset': { borderColor: '#aaaaaa' },
            '&.Mui-focused fieldset': { borderColor: '#2563eb', borderWidth: '1px' },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: '#2563eb' },
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: '#e0e0e0' } },
    },
    MuiIconButton: {
      styleOverrides: { root: { borderRadius: '8px' } },
    },
  },
});

import { createTheme, alpha } from '@mui/material/styles';
import { paletteColors as c } from './colors';

function hexToRgb(hex: string) {
  const n = hex.replace('#', '');
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16),
  };
}

function withAlpha(hex: string, a: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export function createAppTheme(mode: 'light' | 'dark') {
  const isLight = mode === 'light';

  const palette = isLight
    ? {
        mode: 'light' as const,
        primary: { main: c.sky, light: alpha(c.sky, 0.85), dark: c.slate },
        secondary: { main: c.rose, light: alpha(c.rose, 0.85), dark: c.ink },
        error: { main: c.rose },
        warning: { main: c.rose },
        success: { main: c.slate },
        background: { default: c.blush, paper: '#F4F1F4' },
        text: { primary: c.ink, secondary: c.slate },
        divider: alpha(c.slate, 0.15),
      }
    : {
        mode: 'dark' as const,
        primary: { main: c.sky, light: alpha(c.sky, 0.9), dark: c.slate },
        secondary: { main: c.rose, light: alpha(c.rose, 0.9), dark: c.blush },
        error: { main: c.rose },
        warning: { main: c.rose },
        success: { main: c.sky },
        background: { default: c.ink, paper: c.slate },
        text: { primary: c.blush, secondary: alpha(c.blush, 0.65) },
        divider: alpha(c.sky, 0.2),
      };

  return createTheme({
    palette,
    typography: {
      fontFamily: '"Nunito", "Segoe UI", sans-serif',
      h4: { fontWeight: 800 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
      subtitle1: { fontWeight: 600 },
      button: { fontWeight: 700, letterSpacing: '0.01em' },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundImage: isLight
              ? `radial-gradient(ellipse at 15% 0%, ${withAlpha(c.sky, 0.12)} 0%, transparent 55%), radial-gradient(ellipse at 85% 100%, ${withAlpha(c.rose, 0.15)} 0%, transparent 50%)`
              : `radial-gradient(ellipse at 20% 0%, ${withAlpha(c.sky, 0.12)} 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, ${withAlpha(c.rose, 0.08)} 0%, transparent 45%)`,
            backgroundAttachment: 'fixed',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${isLight ? withAlpha(c.slate, 0.12) : withAlpha(c.sky, 0.15)}`,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${isLight ? withAlpha(c.slate, 0.1) : withAlpha(c.sky, 0.12)}`,
            boxShadow: isLight
              ? `0 2px 12px ${withAlpha(c.ink, 0.06)}`
              : `0 2px 16px ${withAlpha(c.ink, 0.4)}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 8,
            padding: '8px 20px',
          },
          containedPrimary: {
            color: c.ink,
            backgroundColor: c.sky,
            '&:hover': { backgroundColor: alpha(c.sky, 0.88) },
            boxShadow: `0 2px 8px ${withAlpha(c.sky, 0.35)}`,
          },
          containedSecondary: {
            color: c.ink,
            backgroundColor: c.rose,
            '&:hover': { backgroundColor: alpha(c.rose, 0.88) },
            boxShadow: `0 2px 8px ${withAlpha(c.rose, 0.3)}`,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8, fontWeight: 600 },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
            border: `1px solid ${isLight ? withAlpha(c.slate, 0.12) : withAlpha(c.sky, 0.2)}`,
            boxShadow: isLight
              ? `0 16px 40px ${withAlpha(c.ink, 0.12)}`
              : `0 16px 48px ${withAlpha(c.ink, 0.5)}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isLight
              ? alpha(c.blush, 0.92)
              : alpha(c.ink, 0.92),
            backdropFilter: 'blur(16px)',
            borderBottom: `1px solid ${isLight ? withAlpha(c.slate, 0.12) : withAlpha(c.sky, 0.15)}`,
            color: isLight ? c.ink : c.blush,
          },
        },
      },
      MuiSlider: {
        styleOverrides: {
          root: { height: 4 },
          thumb: {
            width: 16,
            height: 16,
            '&:hover': {
              boxShadow: `0 0 0 6px ${withAlpha(c.sky, isLight ? 0.2 : 0.25)}`,
            },
          },
          track: { borderRadius: 2 },
          rail: { borderRadius: 2, opacity: isLight ? 0.25 : 0.35 },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: isLight ? withAlpha(c.slate, 0.1) : withAlpha(c.sky, 0.12),
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 10 },
        },
      },
    },
  });
}

import { createTheme } from '@mui/material/styles';

// Hydrangea Blue Premium Design System
const colors = {
  // Primary Hydrangea Blues
  primary: {
    main: 'hsl(210, 70%, 50%)', // Hydrangea 500
    light: 'hsl(210, 50%, 98%)', // Hydrangea 50
    dark: 'hsl(218, 80%, 35%)', // Hydrangea 700
    gradient: 'linear-gradient(135deg, hsl(210, 70%, 50%), hsl(225, 60%, 65%))'
  },
  // Ocean Accents
  secondary: {
    main: 'hsl(200, 75%, 55%)', // Ocean Medium
    light: 'hsl(195, 80%, 70%)', // Ocean Light
    dark: 'hsl(210, 80%, 40%)', // Ocean Deep
  },
  // Success Fresh Cyan
  success: {
    main: 'hsl(187, 80%, 42%)',
    light: 'hsl(187, 80%, 55%)',
    dark: 'hsl(187, 80%, 32%)',
    gradient: 'linear-gradient(135deg, hsl(195, 80%, 70%), hsl(210, 70%, 50%))'
  },
  // Info - Smart decision blue
  info: {
    main: '#17A2B8',
    light: '#5BC0DE',
    dark: '#117A8B',
    gradient: 'linear-gradient(135deg, #17A2B8 0%, #667EEA 100%)'
  },
  // Warning - Attention orange
  warning: {
    main: '#FFC107',
    light: '#FFD54F',
    dark: '#FFA000',
    gradient: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)'
  },
  // Error - Risk red
  error: {
    main: '#DC3545',
    light: '#E57373',
    dark: '#C82333',
    gradient: 'linear-gradient(135deg, #DC3545 0%, #E91E63 100%)'
  },
  // Neutrals - Modern grayscale
  neutral: {
    50: '#F8F9FA',
    100: '#F1F3F5',
    200: '#E9ECEF',
    300: '#DEE2E6',
    400: '#CED4DA',
    500: '#ADB5BD',
    600: '#6C757D',
    700: '#495057',
    800: '#343A40',
    900: '#212529'
  }
};

export const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary.main,
      light: colors.primary.light,
      dark: colors.primary.dark,
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: colors.success.main,
      light: colors.success.light,
      dark: colors.success.dark,
      contrastText: '#FFFFFF'
    },
    success: {
      main: colors.success.main,
      light: colors.success.light,
      dark: colors.success.dark,
      contrastText: '#FFFFFF'
    },
    info: {
      main: colors.info.main,
      light: colors.info.light,
      dark: colors.info.dark,
      contrastText: '#FFFFFF'
    },
    warning: {
      main: colors.warning.main,
      light: colors.warning.light,
      dark: colors.warning.dark,
      contrastText: '#000000'
    },
    error: {
      main: colors.error.main,
      light: colors.error.light,
      dark: colors.error.dark,
      contrastText: '#FFFFFF'
    },
    background: {
      default: colors.neutral[50],
      paper: '#FFFFFF'
    },
    text: {
      primary: colors.neutral[900],
      secondary: colors.neutral[600]
    },
    divider: colors.neutral[200]
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.2
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      letterSpacing: '-0.005em',
      lineHeight: 1.4
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      letterSpacing: '0',
      lineHeight: 1.4
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      letterSpacing: '0.005em',
      lineHeight: 1.5
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      letterSpacing: '0.01em'
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      letterSpacing: '0.01em'
    },
    button: {
      fontSize: '0.9375rem',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.02em'
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      letterSpacing: '0.02em'
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  },
  shape: {
    borderRadius: 16 // 1rem default, use 24px/32px for larger elements // Premium rounded corners (20px+)
  },
  spacing: 8,
  shadows: [
    'none',
    '0 2px 8px -2px hsla(210, 70%, 50%, 0.08)', // Small
    '0 8px 24px -6px hsla(210, 70%, 50%, 0.12)', // Medium
    '0 16px 48px -12px hsla(210, 70%, 50%, 0.18)', // Large
    '0 4px 6px -1px hsla(210, 70%, 50%, 0.1)',
    '0 10px 15px -3px hsla(210, 70%, 50%, 0.12)',
    '0 20px 25px -5px hsla(210, 70%, 50%, 0.15)',
    '0 25px 50px -12px hsla(210, 70%, 50%, 0.2)',
    '0 8px 32px hsla(210, 70%, 50%, 0.16)',
    '0 12px 40px hsla(210, 70%, 50%, 0.18)',
    '0 16px 48px hsla(210, 70%, 50%, 0.2)',
    '0 20px 56px hsla(210, 70%, 50%, 0.22)',
    '0 24px 64px hsla(210, 70%, 50%, 0.24)',
    '0 28px 72px hsla(210, 70%, 50%, 0.26)',
    '0 32px 80px hsla(210, 70%, 50%, 0.28)',
    '0 36px 88px hsla(210, 70%, 50%, 0.3)',
    '0 40px 96px hsla(210, 70%, 50%, 0.32)',
    '0 44px 104px hsla(210, 70%, 50%, 0.34)',
    '0 48px 112px hsla(210, 70%, 50%, 0.36)',
    '0 52px 120px hsla(210, 70%, 50%, 0.38)',
    '0 56px 128px hsla(210, 70%, 50%, 0.4)',
    '0 60px 136px hsla(210, 70%, 50%, 0.42)',
    '0 64px 144px hsla(210, 70%, 50%, 0.44)',
    '0 68px 152px hsla(210, 70%, 50%, 0.46)',
    '0 0 40px hsla(210, 70%, 50%, 0.2)' // Glow
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box'
        },
        html: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale'
        },
        body: {
          scrollBehavior: 'smooth'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 28px',
          fontSize: '0.9375rem',
          letterSpacing: '0.02em',
          minHeight: '48px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: 'none',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(29, 88, 147, 0.25)'
          },
          '&:active': {
            transform: 'translateY(0)'
          }
        },
        contained: {
          boxShadow: '0 4px 12px rgba(29, 88, 147, 0.15)',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(29, 88, 147, 0.25)'
          }
        },
        containedPrimary: {
          background: colors.primary.gradient,
          fontWeight: 700,
          fontSize: '1rem',
          boxShadow: '0 8px 24px rgba(0, 82, 204, 0.3)',
          '&:hover': {
            background: colors.primary.gradient,
            filter: 'brightness(1.15)',
            boxShadow: '0 12px 32px rgba(0, 82, 204, 0.4)',
            transform: 'translateY(-3px)'
          }
        },
        containedSuccess: {
          background: colors.success.gradient,
          fontWeight: 700,
          fontSize: '1rem',
          boxShadow: '0 8px 24px rgba(0, 200, 83, 0.3)',
          '&:hover': {
            background: colors.success.gradient,
            filter: 'brightness(1.15)',
            boxShadow: '0 12px 32px rgba(0, 200, 83, 0.4)',
            transform: 'translateY(-3px)'
          }
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
            background: 'rgba(29, 88, 147, 0.04)'
          }
        },
        sizeLarge: {
          padding: '16px 32px',
          minHeight: '56px',
          fontSize: '1rem',
          borderRadius: '14px'
        },
        sizeSmall: {
          padding: '8px 20px',
          minHeight: '40px',
          fontSize: '0.875rem',
          borderRadius: '10px'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '24px', // Premium 24px rounded corners
          boxShadow: '0 4px 24px rgba(0, 82, 204, 0.08)', // Soft trust blue shadow
          border: '1px solid rgba(0, 82, 204, 0.08)',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)', // Bouncy easing
          overflow: 'hidden',
          background: '#FFFFFF',
          '&:hover': {
            transform: 'translateY(-6px) scale(1.01)',
            boxShadow: '0 16px 48px rgba(0, 82, 204, 0.16)'
          }
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px'
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: '#FFFFFF',
            transition: 'all 0.2s ease',
            '&:hover': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: colors.primary.light
              }
            },
            '&.Mui-focused': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderWidth: '2px',
                borderColor: colors.primary.main
              }
            }
          },
          '& .MuiInputLabel-root': {
            fontWeight: 500
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          fontWeight: 600,
          letterSpacing: '0.02em',
          height: '32px',
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
          }
        },
        filled: {
          '&.MuiChip-colorPrimary': {
            background: colors.primary.gradient
          },
          '&.MuiChip-colorSuccess': {
            background: colors.success.gradient
          },
          '&.MuiChip-colorInfo': {
            background: colors.info.gradient
          }
        }
      }
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: '10px',
          borderRadius: '6px',
          backgroundColor: colors.neutral[200]
        },
        bar: {
          borderRadius: '6px'
        }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '16px 20px',
          alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
        },
        standardSuccess: {
          backgroundColor: 'rgba(40, 167, 69, 0.1)',
          color: colors.success.dark,
          '& .MuiAlert-icon': {
            color: colors.success.main
          }
        },
        standardInfo: {
          backgroundColor: 'rgba(23, 162, 184, 0.1)',
          color: colors.info.dark,
          '& .MuiAlert-icon': {
            color: colors.info.main
          }
        },
        standardWarning: {
          backgroundColor: 'rgba(255, 193, 7, 0.1)',
          color: colors.warning.dark,
          '& .MuiAlert-icon': {
            color: colors.warning.main
          }
        },
        standardError: {
          backgroundColor: 'rgba(220, 53, 69, 0.1)',
          color: colors.error.dark,
          '& .MuiAlert-icon': {
            color: colors.error.main
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px'
        },
        elevation1: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
        },
        elevation2: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        },
        elevation3: {
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.12)'
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(29, 88, 147, 0.08)',
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)'
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)'
        }
      }
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: colors.neutral[200]
        }
      }
    }
  }
});

export { colors };

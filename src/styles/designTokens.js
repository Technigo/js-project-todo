/**
 * Design System - Design Tokens
 * Central source of truth for all design decisions
 */

export const colors = {
  // Primary Gradient
  primary: {
    light: '#DA70D6', // Magenta/Pink
    main: '#B366FF', // Purple
    dark: '#6366F1', // Indigo/Blue
  },

  // Secondary Colors
  secondary: {
    light: '#F472B6', // Hot pink
    main: '#D946EF', // Magenta
    dark: '#7C3AED', // Purple
  },

  // Neutral Colors
  neutral: {
    white: '#FFFFFF',
    light: '#F9FAFB', // Off white
    lighter: '#F3F4F6', // Light gray
    medium: '#E5E7EB', // Medium gray
    dark: '#6B7280', // Dark gray
    darker: '#374151', // Darker gray
    black: '#111827', // Very dark
  },

  // Semantic Colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Accent Colors
  accent: {
    blue: '#3B82F6',
    purple: '#8B5CF6',
    pink: '#EC4899',
    yellow: '#FBBF24',
  },

  // Backgrounds
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
  },

  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #DA70D6 0%, #B366FF 50%, #6366F1 100%)',
    secondary: 'linear-gradient(180deg, #DA70D6 0%, #7C3AED 100%)',
    subtle: 'linear-gradient(135deg, #F3F4F6 0%, #FFFFFF 100%)',
  },
};

export const typography = {
  fontFamily: {
    primary: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    secondary: 'Georgia, serif',
  },

  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
  },

  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  letterSpacing: {
    tight: '-0.02em',
    normal: '0em',
    wide: '0.02em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Text Styles
  styles: {
    h1: {
      fontSize: '2.25rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '1.875rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.375,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.375,
    },
    body: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    small: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },
  },
};

export const spacing = {
  0: '0rem',
  1: '0.25rem', // 4px
  2: '0.5rem', // 8px
  3: '0.75rem', // 12px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  8: '2rem', // 32px
  10: '2.5rem', // 40px
  12: '3rem', // 48px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
};

export const borderRadius = {
  none: '0',
  sm: '0.25rem', // 4px
  base: '0.375rem', // 6px
  md: '0.5rem', // 8px
  lg: '0.75rem', // 12px
  xl: '1rem', // 16px
  '2xl': '1.5rem', // 24px
  '3xl': '2rem', // 32px
  full: '9999px',
};

export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  purple: '0 20px 25px -5px rgba(179, 102, 255, 0.3)',
};

export const transitions = {
  fast: '150ms ease-out',
  base: '200ms ease-out',
  slow: '300ms ease-out',
  slower: '500ms ease-out',

  // Easing functions
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

export const breakpoints = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1010,
  fixed: 1020,
  backdrop: 1030,
  offcanvas: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};

// Component-specific tokens
export const components = {
  button: {
    height: {
      sm: spacing[8], // 32px
      md: spacing[10], // 40px
      lg: spacing[12], // 48px
    },
    fontSize: {
      sm: typography.fontSize.sm,
      md: typography.fontSize.base,
      lg: typography.fontSize.lg,
    },
    padding: {
      sm: `${spacing[2]} ${spacing[4]}`,
      md: `${spacing[3]} ${spacing[6]}`,
      lg: `${spacing[4]} ${spacing[8]}`,
    },
  },

  input: {
    height: spacing[10], // 40px
    padding: `${spacing[2]} ${spacing[4]}`,
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize.base,
  },

  card: {
    padding: spacing[6],
    borderRadius: borderRadius.xl,
    shadow: shadows.md,
  },
};

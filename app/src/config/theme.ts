/**
 * BEAR App Theme Configuration
 * Based on bearforyouth.org brand identity
 *
 * Core Values: Equity, Aspiration, Resilience
 * Focus: Creative arts, social-emotional growth, youth empowerment
 */

export const BEAR_THEME = {
  // Brand Colors
  colors: {
    primary: '#2c5f7d', // Deep Navy Blue - header and primary elements
    secondary: '#5a8ca8', // Medium Blue - secondary elements
    accent: '#d4a574', // Warm Gold/Tan - call-to-action buttons
    background: '#FFFFFF', // White
    backgroundAlt: '#f8f6f3', // Very Light Beige
    cream: '#e8dcc8', // Warm Beige - soft background (main bg from site)
    sand: '#d9cdb8', // Sandy Tan
    sage: '#8FBC8F', // Sage Green - nature/outdoor programs
    sky: '#87CEEB', // Sky Blue - aspirational
    coral: '#e07856', // Warm Coral - energy/activity
    success: '#5a9f7e', // Natural Green
    warning: '#d4a574', // Warm Gold
    error: '#c85a54', // Muted Red
    info: '#5a8ca8', // Medium Blue
    textPrimary: '#2c3e50', // Dark Blue-Gray
    textSecondary: '#5a6c7d', // Medium Blue-Gray
    textTertiary: '#7a8a9a', // Light Blue-Gray
    textLight: '#a8b5c2', // Very Light Blue-Gray
  },

  // Class Type Colors
  classTypes: {
    Shooting: '#3b82f6',
    Archery: '#22c55e',
    Sports: '#f59e0b',
    Music: '#a855f7',
    'Visual Arts': '#ec4899',
    'Dance + Movement': '#f97316',
    'Media Arts': '#06b6d4',
    'Wellness + SEL': '#10b981',
    Tutoring: '#6366f1',
    Animation: '#8b5cf6',
    Drama: '#ef4444',
    STEM: '#0891b2',
    'Fashion Design': '#db2777',
    Cooking: '#f97316',
    Other: '#64748b',
  },

  // Status Colors
  status: {
    scheduled: '#3b82f6',
    completed: '#22c55e',
    cancelled: '#ef4444',
    pending: '#f59e0b',
  },

  // Typography
  fonts: {
    heading: 'Poppins',
    body: 'Inter',
  },

  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Border Radius
  radius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    full: 9999,
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    card: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
};

/**
 * Get color for class type
 */
export const getClassTypeColor = (classType: string): string => {
  return (
    BEAR_THEME.classTypes[classType as keyof typeof BEAR_THEME.classTypes] ||
    BEAR_THEME.classTypes.Other
  );
};

/**
 * Get color for status
 */
export const getStatusColor = (status: string): string => {
  return (
    BEAR_THEME.status[status as keyof typeof BEAR_THEME.status] ||
    BEAR_THEME.status.pending
  );
};

/**
 * Get emoji for class type
 */
export const getClassTypeEmoji = (classType: string): string => {
  const emojis: Record<string, string> = {
    Shooting: '🎯',
    Archery: '🏹',
    Sports: '⚽',
    Music: '🎵',
    'Visual Arts': '🎨',
    'Dance + Movement': '💃',
    'Media Arts': '🎬',
    'Wellness + SEL': '🧘',
    Tutoring: '📚',
    Animation: '🎞️',
    Drama: '🎭',
    STEM: '🔬',
    'Fashion Design': '👗',
    Cooking: '👨‍🍳',
    Other: '📋',
  };
  return emojis[classType] || '📋';
};

/**
 * Tailwind class helpers
 */
export const tw = {
  // Container classes
  container: 'flex-1 bg-neutral-50',
  card: 'bg-white rounded-lg shadow-card p-4 mb-3',
  cardElevated: 'bg-white rounded-lg shadow-elevated p-4 mb-3',

  // Text classes
  heading: 'text-2xl font-bold text-bear-primary',
  subheading: 'text-lg font-semibold text-bear-secondary',
  body: 'text-base text-bear-secondary',
  caption: 'text-sm text-neutral-500',

  // Button classes
  btnPrimary: 'bg-bear-accent rounded-lg px-6 py-3',
  btnSecondary: 'bg-neutral-200 rounded-lg px-6 py-3',
  btnOutline: 'border-2 border-bear-accent rounded-lg px-6 py-3',

  // Layout classes
  row: 'flex-row items-center',
  col: 'flex-col',
  center: 'items-center justify-center',
  spaceBetween: 'flex-row justify-between items-center',

  // Spacing classes
  p4: 'p-4',
  m4: 'mb-4',
  gap4: 'gap-4',
};

export default BEAR_THEME;

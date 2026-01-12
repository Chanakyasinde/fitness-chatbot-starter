export const COLORS = {
  // Dark/Night theme primary
  primary: '#6C63FF', // Electric Violet
  secondary: '#00D2FF', // Cyan

  background: {
    dark: '#0F172A', // Slate 900
    darker: '#020617', // Slate 950
    card: 'rgba(30, 41, 59, 0.7)', // Slate 800 with opacity
  },

  text: {
    primary: '#F8FAFC', // Slate 50
    secondary: '#94A3B8', // Slate 400
    accent: '#38BDF8', // Sky 400
  },

  gradients: {
    // "Midnight Bloom"
    primary: ['#0F172A', '#1E1B4B', '#312E81'] as const,
    // "Neon Dreams"
    accent: ['#4F46E5', '#818CF8'] as const,
    // "Glass"
    glass: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'] as const,
  }
};

export const SPACING = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const FONTS = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  bold: 'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
};

export const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  glow: {
    shadowColor: "#00D2FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  }
};

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: COLORS.primary,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: COLORS.primary,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: COLORS.secondary,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: COLORS.secondary,
  },
};

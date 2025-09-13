// Color Library for Noura Aesthetic Studio Website
// This file contains the complete color palette system for consistent branding

export const colors = {
  // Primary Colors (Brand Anchors)
  primary: {
    coffeeBrown: '#6e553a', // Main brand color for headlines, CTAs, strong visual anchors
    softBeige: '#c4b59a',    // Grounding background tone, warm and welcoming
  },
  
  // Secondary Colors (Supportive Tones)
  secondary: {
    warmSand: '#d7cdb8',    // Alternates with softBeige for section depth and flow
    mutedTaupe: '#b4a78e',  // Secondary text, labels, icons, subtle elements
  },
  
  // Accent & Neutral Colors (Balance and Clarity)
  neutral: {
    offWhite: '#f0ede6',    // Clean backgrounds, cards, forms, overlays
    white: '#ffffff',       // Pure white for maximum contrast
    black: '#000000',       // Pure black for text and borders
  },
  
  // Gradients based on color library
  gradients: {
    primary: 'linear-gradient(135deg, #6e553a 0%, #b4a78e 100%)',
    secondary: 'linear-gradient(135deg, #c4b59a 0%, #d7cdb8 100%)',
    accent: 'linear-gradient(135deg, #f0ede6 0%, #d7cdb8 50%, #c4b59a 100%)',
    warm: 'linear-gradient(135deg, #d7cdb8 0%, #c4b59a 50%, #b4a78e 100%)',
    subtle: 'linear-gradient(135deg, #f0ede6 0%, #ffffff 100%)',
  },
  
  // Text colors for different backgrounds
  text: {
    primary: '#6e553a',      // Main text color (coffee brown)
    secondary: '#b4a78e',    // Secondary text (muted taupe)
    onDark: '#f0ede6',       // Text on dark backgrounds
    onLight: '#6e553a',       // Text on light backgrounds
    muted: '#b4a78e',        // Muted text for less important content
  },
  
  // Background colors
  background: {
    primary: '#c4b59a',      // Main background (soft beige)
    secondary: '#d7cdb8',    // Alternate background (warm sand)
    card: '#f0ede6',         // Card backgrounds (off-white)
    overlay: 'rgba(240, 237, 230, 0.9)', // Semi-transparent overlay
  },
  
  // Border colors
  border: {
    primary: '#b4a78e',      // Main border color
    light: '#d7cdb8',        // Light border for subtle separation
    dark: '#6e553a',         // Dark border for strong separation
  },
  
  // Shadow colors
  shadow: {
    card: 'rgba(110, 85, 58, 0.1)',    // Card shadow with coffee brown tint
    hover: 'rgba(110, 85, 58, 0.15)',   // Hover shadow with coffee brown tint
    subtle: 'rgba(180, 167, 142, 0.1)', // Subtle shadow with taupe tint
  },
} as const;

// Type definitions for color usage
export type ColorName = keyof typeof colors;
export type ColorGroup = keyof typeof colors.primary | keyof colors.secondary | keyof colors.neutral;

// Helper function to get color by path
export const getColor = (path: string): string => {
  const keys = path.split('.');
  let current: any = colors;
  
  for (const key of keys) {
    if (current[key] === undefined) {
      console.warn(`Color path "${path}" not found, returning fallback`);
      return colors.primary.coffeeBrown;
    }
    current = current[key];
  }
  
  return typeof current === 'string' ? current : colors.primary.coffeeBrown;
};

// CSS custom properties for use in global styles
export const cssVariables = `
  :root {
    /* Primary Colors */
    --color-coffee-brown: #6e553a;
    --color-soft-beige: #c4b59a;
    
    /* Secondary Colors */
    --color-warm-sand: #d7cdb8;
    --color-muted-taupe: #b4a78e;
    
    /* Neutral Colors */
    --color-off-white: #f0ede6;
    --color-white: #ffffff;
    --color-black: #000000;
    
    /* Gradients */
    --gradient-primary: linear-gradient(135deg, #6e553a 0%, #b4a78e 100%);
    --gradient-secondary: linear-gradient(135deg, #c4b59a 0%, #d7cdb8 100%);
    --gradient-accent: linear-gradient(135deg, #f0ede6 0%, #d7cdb8 50%, #c4b59a 100%);
    --gradient-warm: linear-gradient(135deg, #d7cdb8 0%, #c4b59a 50%, #b4a78e 100%);
    --gradient-subtle: linear-gradient(135deg, #f0ede6 0%, #ffffff 100%);
    
    /* Text Colors */
    --text-primary: #6e553a;
    --text-secondary: #b4a78e;
    --text-on-dark: #f0ede6;
    --text-on-light: #6e553a;
    --text-muted: #b4a78e;
    
    /* Background Colors */
    --bg-primary: #c4b59a;
    --bg-secondary: #d7cdb8;
    --bg-card: #f0ede6;
    --bg-overlay: rgba(240, 237, 230, 0.9);
    
    /* Border Colors */
    --border-primary: #b4a78e;
    --border-light: #d7cdb8;
    --border-dark: #6e553a;
    
    /* Shadow Colors */
    --shadow-card: rgba(110, 85, 58, 0.1);
    --shadow-hover: rgba(110, 85, 58, 0.15);
    --shadow-subtle: rgba(180, 167, 142, 0.1);
  }
`;
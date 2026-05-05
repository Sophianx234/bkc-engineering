'use client';

interface BackgroundTextureProps {
  variant?: 'diagonal' | 'grid';
  theme?: 'light' | 'dark';
  opacity?: number;
}

export default function BackgroundTexture({ 
  variant = 'diagonal', 
  theme = 'dark',
  opacity = 100 
}: BackgroundTextureProps) {
  
  // Define colors based on the theme
  const lineColor = theme === 'dark' 
    ? 'rgba(255, 255, 255, 0.04)' // Faint white line for dark backgrounds
    : 'rgba(0, 0, 0, 0.03)';      // Faint black line for light backgrounds

  // 1. DIAGONAL PINSTRIPES (Like the Testimonials section)
  const diagonalPattern = `
    repeating-linear-gradient(
      -45deg, 
      transparent, 
      transparent 7px, 
      ${lineColor} 7px, 
      ${lineColor} 8px
    )
  `;

  // 2. FINE GRID PATTERN (Like the 'Why Choose Us' section)
  const gridPattern = `
    repeating-linear-gradient(45deg, ${lineColor} 0, ${lineColor} 1px, transparent 1px, transparent 16px), 
    repeating-linear-gradient(-45deg, ${lineColor} 0, ${lineColor} 1px, transparent 1px, transparent 16px)
  `;

  return (
    <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 1px, transparent 16px), 
            repeating-linear-gradient(-45deg, #000 0, #000 1px, transparent 1px, transparent 16px)
          `,
        }}
      />

  );
}
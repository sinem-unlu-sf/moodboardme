// Convert hex to RGB
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null
}

// Calculate Euclidean distance between two RGB colors
export function colorDistance(
  color1: { r: number; g: number; b: number },
  color2: { r: number; g: number; b: number }
): number {
  const rDiff = color1.r - color2.r
  const gDiff = color1.g - color2.g
  const bDiff = color1.b - color2.b
  return Math.sqrt(rDiff * rDiff + gDiff * gDiff + bDiff * bDiff)
}

// Find the closest color in the palette
export function findClosestColor(
  color: { r: number; g: number; b: number },
  palette: string[]
): number {
  let minDistance = Infinity
  
  for (const paletteColor of palette) {
    const paletteRgb = hexToRgb(paletteColor)
    if (paletteRgb) {
      const distance = colorDistance(color, paletteRgb)
      if (distance < minDistance) {
        minDistance = distance
      }
    }
  }
  
  return minDistance
}

// Calculate a color match score (0-1, higher is better)
export function calculateColorScore(imageColor: string, palette: string[]): number {
  const rgb = hexToRgb(imageColor)
  if (!rgb) return 0
  
  const distance = findClosestColor(rgb, palette)
  // Normalize distance (max Euclidean distance in RGB space is ~442)
  // Invert so that smaller distance = higher score
  const score = Math.max(0, 1 - distance / 442)
  return score
}

// Extract dominant color from image URL (simplified - in production use actual image analysis)
// This is a placeholder - actual implementation would analyze the image
export function getDominantColor(imageUrl: string): string {
  // In a real implementation, this would use Canvas API or external service
  // to analyze the image and extract the dominant color
  // For now, return a placeholder
  return '#808080'
}

// Score an image based on color palette match
export function scoreImageByPalette(
  imageColor: string,
  palette: string[]
): number {
  return calculateColorScore(imageColor, palette)
}

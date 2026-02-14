import { NextRequest, NextResponse } from 'next/server'
import { aesthetics } from '@/app/data/aesthetics'

interface ImageResult {
  id: string
  url: string
  thumbnail: string
  alt: string
  source: string
  color: string
}

// Unsplash API
async function fetchFromUnsplash(
  query: string,
  count: number = 10
): Promise<ImageResult[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY

  if (!accessKey) {
    console.warn('Unsplash API key not configured')
    return []
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&per_page=${count}&orientation=portrait`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    )

    if (!response.ok) {
      console.error('Unsplash API error:', response.status)
      return []
    }

    const data = await response.json()

    return data.results.map((photo: any) => ({
      id: `unsplash-${photo.id}`,
      url: photo.urls.regular,
      thumbnail: photo.urls.small,
      alt: photo.alt_description || photo.description || 'Aesthetic image',
      source: 'unsplash',
      color: photo.color || '#808080',
    }))
  } catch (error) {
    console.error('Error fetching from Unsplash:', error)
    return []
  }
}

// Pexels API
async function fetchFromPexels(
  query: string,
  count: number = 10
): Promise<ImageResult[]> {
  const apiKey = process.env.PEXELS_API_KEY

  if (!apiKey) {
    console.warn('Pexels API key not configured')
    return []
  }

  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(
        query
      )}&per_page=${count}&orientation=portrait`,
      {
        headers: {
          Authorization: apiKey,
        },
      }
    )

    if (!response.ok) {
      console.error('Pexels API error:', response.status)
      return []
    }

    const data = await response.json()

    return data.photos.map((photo: any) => ({
      id: `pexels-${photo.id}`,
      url: photo.src.large,
      thumbnail: photo.src.medium,
      alt: photo.alt || 'Aesthetic image',
      source: 'pexels',
      color: photo.avg_color || '#808080',
    }))
  } catch (error) {
    console.error('Error fetching from Pexels:', error)
    return []
  }
}

// Score images based on color palette match
function scoreImageByColor(imageColor: string, palette: string[]): number {
  // Convert hex to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null
  }

  const imageRgb = hexToRgb(imageColor)
  if (!imageRgb) return 0

  let minDistance = Infinity

  for (const paletteColor of palette) {
    const paletteRgb = hexToRgb(paletteColor)
    if (paletteRgb) {
      const distance = Math.sqrt(
        Math.pow(imageRgb.r - paletteRgb.r, 2) +
          Math.pow(imageRgb.g - paletteRgb.g, 2) +
          Math.pow(imageRgb.b - paletteRgb.b, 2)
      )
      minDistance = Math.min(minDistance, distance)
    }
  }

  // Normalize score (0-1, higher is better)
  return Math.max(0, 1 - minDistance / 442)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { aesthetics: selectedAesthetics, palette, seed, count = 16 } = body

    if (!selectedAesthetics || !palette) {
      return NextResponse.json(
        { error: 'Missing aesthetics or palette' },
        { status: 400 }
      )
    }

    // Get keywords for selected aesthetics
    const selectedAestheticObjs = aesthetics.filter((a) =>
      selectedAesthetics.includes(a.id)
    )

    // Combine keywords from all selected aesthetics
    const allKeywords = selectedAestheticObjs.flatMap((a) => a.keywords)

    // Shuffle keywords based on seed for variety
    const shuffled = [...allKeywords]
    if (seed) {
      // Simple shuffle with seed
      const random = (s: number) => {
        const x = Math.sin(s++) * 10000
        return x - Math.floor(x)
      }
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(random(seed + i) * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
    }

    // Create search queries (combine 2-3 keywords for better results)
    const queries: string[] = []

    // Add some combined queries with shuffled keywords
    for (let i = 0; i < Math.min(4, shuffled.length); i++) {
      const keyword1 = shuffled[i]
      const keyword2 = shuffled[(i + 2) % shuffled.length]
      queries.push(`${keyword1} ${keyword2}`)
    }

    // Add individual shuffled keywords
    queries.push(...shuffled.slice(0, 6))

    // Fetch images from both sources
    const imagePromises: Promise<ImageResult[]>[] = []

    // Fetch from multiple queries
    for (const query of queries.slice(0, 6)) {
      imagePromises.push(fetchFromUnsplash(query, 5))
      imagePromises.push(fetchFromPexels(query, 5))
    }

    const imageResults = await Promise.all(imagePromises)
    let allImages = imageResults.flat()

    // Deduplicate by ID
    const uniqueImages = Array.from(
      new Map(allImages.map((img) => [img.id, img])).values()
    )

    // Score images by color match
    const scoredImages = uniqueImages.map((image) => ({
      ...image,
      score: scoreImageByColor(image.color, palette),
    }))

    // Sort by score and take top images based on count
    scoredImages.sort((a, b) => b.score - a.score)
    
    // Add some randomization to avoid always getting the same top results
    const topPool = scoredImages.slice(0, Math.min(scoredImages.length, count * 2))
    
    // Shuffle the top pool slightly for variety
    if (seed) {
      const random = (s: number) => {
        const x = Math.sin(s++) * 10000
        return x - Math.floor(x)
      }
      for (let i = topPool.length - 1; i > 0; i--) {
        const j = Math.floor(random(seed + i + 1000) * (i + 1))
        ;[topPool[i], topPool[j]] = [topPool[j], topPool[i]]
      }
    }
    
    const selectedImages = topPool.slice(0, count)

    // If we don't have enough images, use fallback images
    if (selectedImages.length === 0) {
      return NextResponse.json({
        images: getFallbackImages().slice(0, count),
      })
    }

    return NextResponse.json({
      images: selectedImages.map(({ score, ...image }) => image),
    })
  } catch (error) {
    console.error('Error in image search API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    )
  }
}

// Fallback images when APIs are not available
function getFallbackImages(): ImageResult[] {
  const fallbackUrls = [
    'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36',
    'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98',
    'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2',
    'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1',
  ]

  return fallbackUrls.map((url, index) => ({
    id: `fallback-${index}`,
    url: `${url}?w=800&h=1200&fit=crop`,
    thumbnail: `${url}?w=400&h=600&fit=crop`,
    alt: 'Aesthetic inspiration',
    source: 'unsplash',
    color: '#808080',
  }))
}

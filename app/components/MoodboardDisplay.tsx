'use client'

import { useRef, useState } from 'react'
import { useMoodboardStore } from '../lib/store'
import { toPng } from 'html-to-image'
import CollageView from './CollageView'

interface MoodboardDisplayProps {
  isLoading: boolean
  onRegenerate: () => void
}

type ViewMode = 'grid' | 'collage'
type CollageStyle = 'masonry' | 'polaroid' | 'scattered' | 'magazine'

export default function MoodboardDisplay({
  isLoading,
  onRegenerate,
}: MoodboardDisplayProps) {
  const { moodboardImages, toggleImageLock } = useMoodboardStore()
  const moodboardRef = useRef<HTMLDivElement>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [collageStyle, setCollageStyle] = useState<CollageStyle>('masonry')

  const handleDownload = async () => {
    if (!moodboardRef.current) return

    setIsExporting(true)
    try {
      const dataUrl = await toPng(moodboardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      })

      const link = document.createElement('a')
      link.download = `moodboard-${Date.now()}.png`
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error('Error exporting moodboard:', error)
      alert('Failed to export moodboard. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Your Moodboard
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  if (moodboardImages.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Your Moodboard ✨
        </h2>
        <div className="flex flex-wrap gap-3">
          {/* View mode toggle */}
          <div className="flex gap-2 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white shadow-sm text-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📱 Grid
            </button>
            <button
              onClick={() => setViewMode('collage')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                viewMode === 'collage'
                  ? 'bg-white shadow-sm text-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🎨 Collage
            </button>
          </div>

          <button
            onClick={onRegenerate}
            disabled={isExporting}
            className="px-6 py-2 border-2 border-purple-500 text-purple-600 rounded-full font-medium hover:bg-purple-50 transition-colors"
          >
            🔄 Regenerate
          </button>
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="px-6 py-2 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
          >
            {isExporting ? '⏳ Exporting...' : '⬇️ Download'}
          </button>
        </div>
      </div>

      {/* Collage style selector (only show in collage mode) */}
      {viewMode === 'collage' && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm font-medium text-gray-700 self-center mr-2">
            Layout Style:
          </span>
          {(['masonry', 'polaroid', 'scattered', 'magazine'] as CollageStyle[]).map(
            (style) => (
              <button
                key={style}
                onClick={() => setCollageStyle(style)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  collageStyle === style
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </button>
            )
          )}
        </div>
      )}

      {/* Moodboard display */}
      <div
        ref={moodboardRef}
        className="bg-white p-6 rounded-2xl shadow-xl"
      >
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {moodboardImages.map((image) => (
              <div
                key={image.id}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100"
              >
                <img
                  src={image.thumbnail}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => toggleImageLock(image.id)}
                    className="px-3 py-2 bg-white rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                    title={image.locked ? 'Unlock image' : 'Lock image'}
                  >
                    {image.locked ? '🔒' : '🔓'}
                  </button>
                  <a
                    href={image.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-white rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                  >
                    View
                  </a>
                </div>

                {/* Lock indicator */}
                {image.locked && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center">
                    🔒
                  </div>
                )}

                {/* Source badge */}
                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black bg-opacity-60 text-white text-xs rounded">
                  {image.source}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <CollageView images={moodboardImages} layoutStyle={collageStyle} />
        )}
      </div>

      {/* Attribution */}
      <p className="text-xs text-gray-500 text-center">
        Images sourced from Unsplash and Pexels
      </p>
    </div>
  )
}

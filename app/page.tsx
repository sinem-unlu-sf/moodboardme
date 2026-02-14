'use client'

import { useState } from 'react'
import AestheticSelector from './components/AestheticSelector'
import ColorPaletteSelector from './components/ColorPaletteSelector'
import MoodboardDisplay from './components/MoodboardDisplay'
import { useMoodboardStore } from './lib/store'

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false)
  const { selectedAesthetics, selectedPalette, moodboardImages, setMoodboardImages } = useMoodboardStore()

  const canGenerate = selectedAesthetics.length > 0 && selectedPalette.length > 0

  const handleGenerate = async () => {
    if (!canGenerate) return

    setIsGenerating(true)
    try {
      // Get locked images to preserve them
      const lockedImages = moodboardImages.filter(img => img.locked)
      const neededCount = 16 - lockedImages.length

      const response = await fetch('/api/images/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          aesthetics: selectedAesthetics,
          palette: selectedPalette,
          seed: Date.now(), // Add random seed for different results
          count: neededCount,
        }),
      })

      const data = await response.json()
      
      // Merge locked images with new images
      const newImages = [...lockedImages, ...data.images]
      setMoodboardImages(newImages)
    } catch (error) {
      console.error('Error generating moodboard:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="border-b border-white/20 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            ✨ Moodboard Generator
          </h1>
          <p className="mt-2 text-gray-600">
            Create your perfect aesthetic in seconds
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Selection Area */}
        <div className="space-y-8 mb-8">
          {/* Aesthetic Selection */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Choose Your Aesthetics
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Select up to 3 aesthetics that resonate with you
            </p>
            <AestheticSelector />
          </section>

          {/* Color Palette Selection */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Pick Your Color Palette
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Choose a preset palette or create your own
            </p>
            <ColorPaletteSelector />
          </section>

          {/* Generate Button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isGenerating}
              className={`
                px-8 py-4 rounded-full text-lg font-semibold
                transition-all duration-300 transform
                ${
                  canGenerate && !isGenerating
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-105 hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              {isGenerating ? '✨ Generating Magic...' : '🎨 Generate Moodboard'}
            </button>
          </div>
        </div>

        {/* Moodboard Display */}
        {(moodboardImages.length > 0 || isGenerating) && (
          <section className="mt-12">
            <MoodboardDisplay isLoading={isGenerating} onRegenerate={handleGenerate} />
          </section>
        )}
      </div>
    </main>
  )
}

'use client'

import { useState } from 'react'
import { presetPalettes } from '../data/palettes'
import { useMoodboardStore } from '../lib/store'

export default function ColorPaletteSelector() {
  const { selectedPalette, setSelectedPalette, setCustomPalette } =
    useMoodboardStore()
  const [showCustom, setShowCustom] = useState(false)
  const [customColors, setCustomColors] = useState<string[]>([
    '#FFFFFF',
    '#000000',
    '#FF69B4',
  ])

  const handlePresetSelect = (colors: string[]) => {
    setSelectedPalette(colors)
    setShowCustom(false)
  }

  const handleCustomColorChange = (index: number, color: string) => {
    const newColors = [...customColors]
    newColors[index] = color
    setCustomColors(newColors)
  }

  const handleAddCustomColor = () => {
    if (customColors.length < 5) {
      setCustomColors([...customColors, '#FFFFFF'])
    }
  }

  const handleRemoveCustomColor = (index: number) => {
    if (customColors.length > 3) {
      setCustomColors(customColors.filter((_, i) => i !== index))
    }
  }

  const handleApplyCustom = () => {
    setCustomPalette(customColors)
    setShowCustom(false)
  }

  const isPaletteSelected = (colors: string[]) => {
    return (
      selectedPalette.length === colors.length &&
      selectedPalette.every((color, idx) => color === colors[idx])
    )
  }

  return (
    <div className="space-y-6">
      {/* Preset Palettes */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {presetPalettes.map((palette) => {
          const isSelected = isPaletteSelected(palette.colors)

          return (
            <button
              key={palette.id}
              onClick={() => handlePresetSelect(palette.colors)}
              className={`
                p-4 rounded-xl border-2 transition-all duration-300
                ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                }
              `}
            >
              <div className="flex gap-1 mb-2">
                {palette.colors.map((color, idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-12 rounded-md border border-gray-200"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-900 text-center">
                {palette.name}
              </p>
              {isSelected && (
                <div className="mt-2 text-purple-500 text-center text-xs">
                  ✓ Selected
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Custom Palette Section */}
      <div className="border-t pt-6">
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="text-purple-600 font-medium hover:text-purple-700 mb-4"
        >
          {showCustom ? '− Hide Custom Palette' : '+ Create Custom Palette'}
        </button>

        {showCustom && (
          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            <h3 className="font-semibold text-gray-900 mb-4">
              Custom Color Palette
            </h3>
            <div className="space-y-3">
              {customColors.map((color, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) =>
                      handleCustomColorChange(index, e.target.value)
                    }
                    className="w-16 h-10 rounded border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={color}
                    onChange={(e) =>
                      handleCustomColorChange(index, e.target.value)
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                    placeholder="#FFFFFF"
                  />
                  {customColors.length > 3 && (
                    <button
                      onClick={() => handleRemoveCustomColor(index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-4">
              {customColors.length < 5 && (
                <button
                  onClick={handleAddCustomColor}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  + Add Color
                </button>
              )}
              <button
                onClick={handleApplyCustom}
                className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
              >
                Apply Custom Palette
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

'use client'

import { aesthetics } from '../data/aesthetics'
import { useMoodboardStore } from '../lib/store'

export default function AestheticSelector() {
  const { selectedAesthetics, toggleAesthetic } = useMoodboardStore()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {aesthetics.map((aesthetic) => {
        const isSelected = selectedAesthetics.includes(aesthetic.id)
        const isDisabled =
          !isSelected && selectedAesthetics.length >= 3

        return (
          <button
            key={aesthetic.id}
            onClick={() => toggleAesthetic(aesthetic.id)}
            disabled={isDisabled}
            className={`
              relative p-6 rounded-2xl border-2 text-left transition-all duration-300
              ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 shadow-lg scale-105'
                  : isDisabled
                  ? 'border-gray-200 bg-white opacity-50 cursor-not-allowed'
                  : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
              }
            `}
          >
            {/* Selection indicator */}
            {isSelected && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
            )}

            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {aesthetic.label}
            </h3>
            <p className="text-sm text-gray-600">{aesthetic.description}</p>

            {/* Keywords preview */}
            <div className="mt-3 flex flex-wrap gap-1">
              {aesthetic.keywords.slice(0, 3).map((keyword, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </button>
        )
      })}
    </div>
  )
}

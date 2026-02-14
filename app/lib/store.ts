import { create } from 'zustand'

export interface MoodboardImage {
  id: string
  url: string
  thumbnail: string
  alt: string
  source: string
  locked?: boolean
}

export interface MoodboardState {
  selectedAesthetics: string[]
  selectedPalette: string[]
  customPalette: string[]
  moodboardImages: MoodboardImage[]
  setSelectedAesthetics: (aesthetics: string[]) => void
  toggleAesthetic: (aestheticId: string) => void
  setSelectedPalette: (palette: string[]) => void
  setCustomPalette: (colors: string[]) => void
  setMoodboardImages: (images: MoodboardImage[]) => void
  toggleImageLock: (imageId: string) => void
  replaceImage: (imageId: string, newImage: MoodboardImage) => void
  reset: () => void
}

export const useMoodboardStore = create<MoodboardState>((set) => ({
  selectedAesthetics: [],
  selectedPalette: [],
  customPalette: [],
  moodboardImages: [],

  setSelectedAesthetics: (aesthetics) =>
    set({ selectedAesthetics: aesthetics }),

  toggleAesthetic: (aestheticId) =>
    set((state) => {
      const isSelected = state.selectedAesthetics.includes(aestheticId)
      if (isSelected) {
        return {
          selectedAesthetics: state.selectedAesthetics.filter(
            (id) => id !== aestheticId
          ),
        }
      } else if (state.selectedAesthetics.length < 3) {
        return {
          selectedAesthetics: [...state.selectedAesthetics, aestheticId],
        }
      }
      return state
    }),

  setSelectedPalette: (palette) => set({ selectedPalette: palette }),

  setCustomPalette: (colors) =>
    set({ customPalette: colors, selectedPalette: colors }),

  setMoodboardImages: (images) => set({ moodboardImages: images }),

  toggleImageLock: (imageId) =>
    set((state) => ({
      moodboardImages: state.moodboardImages.map((img) =>
        img.id === imageId ? { ...img, locked: !img.locked } : img
      ),
    })),

  replaceImage: (imageId, newImage) =>
    set((state) => ({
      moodboardImages: state.moodboardImages.map((img) =>
        img.id === imageId ? newImage : img
      ),
    })),

  reset: () =>
    set({
      selectedAesthetics: [],
      selectedPalette: [],
      customPalette: [],
      moodboardImages: [],
    }),
}))

export interface ColorPalette {
  id: string
  name: string
  colors: string[]
}

export const presetPalettes: ColorPalette[] = [
  {
    id: 'beige-neutrals',
    name: 'Beige Neutrals',
    colors: ['#F5F5DC', '#E8DCC4', '#D4C5B9', '#C4B5A0', '#A89F91'],
  },
  {
    id: 'moody-browns',
    name: 'Moody Browns',
    colors: ['#3E2723', '#5D4037', '#6D4C41', '#8D6E63', '#A1887F'],
  },
  {
    id: 'black-cream',
    name: 'Black & Cream',
    colors: ['#000000', '#2C2C2C', '#FFFDD0', '#F5F5DC', '#FAEBD7'],
  },
  {
    id: 'soft-pastels',
    name: 'Soft Pastels',
    colors: ['#FFE5E5', '#FFF0F5', '#E6E6FA', '#F0E6FF', '#FFE6F0'],
  },
  {
    id: 'pink-blush',
    name: 'Pink Blush',
    colors: ['#FFC0CB', '#FFB6C1', '#FF69B4', '#FF1493', '#C71585'],
  },
  {
    id: 'sage-green',
    name: 'Sage & Green',
    colors: ['#B2C9AB', '#87A878', '#6B8F71', '#4A7C59', '#2F5940'],
  },
  {
    id: 'ocean-blues',
    name: 'Ocean Blues',
    colors: ['#E0F2F7', '#B3E5FC', '#81D4FA', '#4FC3F7', '#29B6F6'],
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    colors: ['#E07A5F', '#D4705F', '#C8655F', '#BC5A5F', '#B04F5F'],
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    colors: ['#FFFFFF', '#CCCCCC', '#999999', '#666666', '#000000'],
  },
  {
    id: 'lavender-dreams',
    name: 'Lavender Dreams',
    colors: ['#E6E6FA', '#D8BFD8', '#DDA0DD', '#BA55D3', '#9370DB'],
  },
]

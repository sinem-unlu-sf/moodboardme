'use client'

import { useMoodboardStore, MoodboardImage } from '../lib/store'

interface CollageViewProps {
  images: MoodboardImage[]
  layoutStyle: 'masonry' | 'polaroid' | 'scattered' | 'magazine'
}

export default function CollageView({ images, layoutStyle }: CollageViewProps) {
  if (layoutStyle === 'masonry') {
    return <MasonryLayout images={images} />
  } else if (layoutStyle === 'polaroid') {
    return <PolaroidLayout images={images} />
  } else if (layoutStyle === 'scattered') {
    return <ScatteredLayout images={images} />
  } else if (layoutStyle === 'magazine') {
    return <MagazineLayout images={images} />
  }
  return null
}

// Masonry/Pinterest-style layout
function MasonryLayout({ images }: { images: MoodboardImage[] }) {
  const columns = [
    images.filter((_, i) => i % 4 === 0),
    images.filter((_, i) => i % 4 === 1),
    images.filter((_, i) => i % 4 === 2),
    images.filter((_, i) => i % 4 === 3),
  ]

  return (
    <div className="flex gap-3">
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-3">
          {column.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={image.thumbnail}
                alt={image.alt}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

// Polaroid-style layout
function PolaroidLayout({ images }: { images: MoodboardImage[] }) {
  const rotations = [2, -1, 3, -2, 1, -3, 2, -1, 3, -2, 1, -3, 2, -1, 3, -2]

  return (
    <div className="grid grid-cols-4 gap-6 p-8">
      {images.map((image, index) => (
        <div
          key={image.id}
          className="relative bg-white p-4 pb-12 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
          style={{
            transform: `rotate(${rotations[index]}deg)`,
          }}
        >
          <div className="relative overflow-hidden">
            <img
              src={image.thumbnail}
              alt={image.alt}
              className="w-full aspect-square object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-gray-600 font-handwriting">
            {image.alt.split(' ').slice(0, 3).join(' ')}
          </div>
        </div>
      ))}
    </div>
  )
}

// Scattered/artistic layout
function ScatteredLayout({ images }: { images: MoodboardImage[] }) {
  const positions = [
    { top: '5%', left: '5%', width: '25%', rotate: 3 },
    { top: '5%', left: '35%', width: '20%', rotate: -2 },
    { top: '8%', left: '60%', width: '30%', rotate: 1 },
    { top: '30%', left: '10%', width: '22%', rotate: -3 },
    { top: '28%', left: '38%', width: '28%', rotate: 2 },
    { top: '35%', left: '70%', width: '24%', rotate: -1 },
    { top: '55%', left: '5%', width: '26%', rotate: 2 },
    { top: '58%', left: '35%', width: '23%', rotate: -2 },
    { top: '52%', left: '62%', width: '25%', rotate: 1 },
    { top: '78%', left: '8%', width: '24%', rotate: -1 },
    { top: '75%', left: '36%', width: '27%', rotate: 3 },
    { top: '80%', left: '67%', width: '22%', rotate: -2 },
  ]

  return (
    <div className="relative w-full" style={{ paddingBottom: '100%' }}>
      {images.slice(0, 12).map((image, index) => {
        const pos = positions[index] || positions[0]
        return (
          <div
            key={image.id}
            className="absolute shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10"
            style={{
              top: pos.top,
              left: pos.left,
              width: pos.width,
              transform: `rotate(${pos.rotate}deg)`,
            }}
          >
            <img
              src={image.thumbnail}
              alt={image.alt}
              className="w-full h-auto object-cover rounded-lg"
              loading="lazy"
            />
          </div>
        )
      })}
    </div>
  )
}

// Magazine-style layout with varying sizes
function MagazineLayout({ images }: { images: MoodboardImage[] }) {
  const layouts = [
    { cols: 'col-span-2', rows: 'row-span-2' }, // Large
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
    { cols: 'col-span-1', rows: 'row-span-2' }, // Tall
    { cols: 'col-span-2', rows: 'row-span-1' }, // Wide
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
    { cols: 'col-span-2', rows: 'row-span-1' }, // Wide
    { cols: 'col-span-1', rows: 'row-span-2' }, // Tall
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
    { cols: 'col-span-2', rows: 'row-span-2' }, // Large
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
    { cols: 'col-span-1', rows: 'row-span-1' }, // Small
  ]

  return (
    <div className="grid grid-cols-4 grid-rows-6 gap-3 auto-rows-fr">
      {images.slice(0, 12).map((image, index) => {
        const layout = layouts[index] || layouts[1]
        return (
          <div
            key={image.id}
            className={`relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all ${layout.cols} ${layout.rows}`}
          >
            <img
              src={image.thumbnail}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )
      })}
    </div>
  )
}

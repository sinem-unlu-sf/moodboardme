# 🎨 Moodboard Generator

A beautiful web application that generates curated moodboards based on aesthetic preferences and color palettes. Built for Gen Z users interested in aesthetics, fashion, lifestyle, and visual inspiration.

## ✨ Features

- **Aesthetic Selection**: Choose from 9 popular aesthetics including Dark Academia, Clean Girl, Y2K, and more
- **Color Palette Customization**: Select from preset palettes or create your own custom color scheme
- **Instant Generation**: Generate moodboards in seconds with AI-powered image curation
- **Smart Filtering**: Images are automatically ranked by aesthetic relevance and color match
- **Export & Share**: Download your moodboard as high-quality PNG
- **Regeneration**: Create multiple variations with the same preferences
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- API keys from:
  - [Unsplash](https://unsplash.com/developers) (free)
  - [Pexels](https://www.pexels.com/api/) (free)

### Installation

1. **Clone the repository**
   ```bash
   cd moodboardme
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys:
   ```
   UNSPLASH_ACCESS_KEY=your_unsplash_key_here
   PEXELS_API_KEY=your_pexels_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

1. **Select Aesthetics**: Choose 1-3 aesthetic styles that resonate with you
2. **Pick Colors**: Select a preset color palette or create your own
3. **Generate**: Click "Generate Moodboard" to create your curated board
4. **Customize**: Lock images you love and regenerate the rest
5. **Export**: Download your moodboard as a PNG file

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Image APIs**: Unsplash & Pexels
- **Image Export**: html-to-image
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
moodboardme/
├── app/
│   ├── api/
│   │   └── images/
│   │       └── search/
│   │           └── route.ts        # Image fetching API
│   ├── components/
│   │   ├── AestheticSelector.tsx   # Aesthetic selection UI
│   │   ├── ColorPaletteSelector.tsx # Palette selection UI
│   │   └── MoodboardDisplay.tsx    # Moodboard grid & export
│   ├── data/
│   │   ├── aesthetics.ts           # Aesthetic definitions
│   │   └── palettes.ts             # Color palette presets
│   ├── lib/
│   │   ├── store.ts                # Zustand state management
│   │   └── colorUtils.ts           # Color processing utilities
│   ├── layout.tsx
│   ├── page.tsx                    # Main page
│   └── globals.css
├── public/
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Available Aesthetics

- **Dark Academia**: Scholarly, vintage, moody vibes
- **Clean Girl**: Minimal, fresh, effortless beauty
- **Academic Weapon**: Focused, organized, productive
- **Coquette**: Romantic, delicate, feminine
- **Soft Girl**: Pastel, cute, cozy
- **Minimalist**: Simple, clean, intentional
- **Old Money**: Timeless, elegant, sophisticated
- **Y2K**: Early 2000s, playful, nostalgic
- **Indie Sleaze**: Gritty, edgy, artistic

## 🎨 Color Palettes

10 preset palettes including:
- Beige Neutrals
- Moody Browns
- Black & Cream
- Soft Pastels
- Pink Blush
- And more...

Plus custom palette creation with 3-5 colors.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add your environment variables in Vercel project settings
4. Deploy!

The application is optimized for Vercel's serverless platform.

## 🔮 Future Enhancements

- [ ] User accounts and saved boards
- [ ] Social sharing features
- [ ] AI-generated images integration
- [ ] Seasonal aesthetic collections
- [ ] Board captions and titles
- [ ] Pinterest-style infinite scroll
- [ ] Mobile app version

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Images powered by [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com)
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)

## 💬 Support

For issues or questions, please open an issue on GitHub.

---

Made with ✨ for aesthetic lovers everywhere

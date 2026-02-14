# 🔑 API Keys Setup Guide

## Required APIs

This application requires API keys from two image providers. Both are **free** and easy to set up.

## 1. Unsplash API

### Why Unsplash?
- High-quality, curated photography
- Free tier: 50 requests/hour
- Perfect for aesthetic imagery

### Setup Steps:

1. **Create an Account**
   - Go to [https://unsplash.com/join](https://unsplash.com/join)
   - Sign up with email or social login

2. **Register as a Developer**
   - Visit [https://unsplash.com/developers](https://unsplash.com/developers)
   - Click "Register as a developer"
   - Accept the API Terms

3. **Create a New Application**
   - Go to [Your Apps](https://unsplash.com/oauth/applications)
   - Click "New Application"
   - Fill in the details:
     - **Application name**: Moodboard Generator
     - **Description**: Personal moodboard creation tool
     - Accept the terms
   - Click "Create application"

4. **Copy Your Access Key**
   - On your application page, find "Access Key"
   - Copy the key (starts with something like `abc123...`)
   - Add to your `.env` file:
     ```
     UNSPLASH_ACCESS_KEY=your_access_key_here
     ```

### Rate Limits
- **Demo (Development)**: 50 requests/hour
- **Production**: 5,000 requests/hour (requires approval)

---

## 2. Pexels API

### Why Pexels?
- Large library of free stock photos
- Very generous free tier
- Great variety of content

### Setup Steps:

1. **Create an Account**
   - Go to [https://www.pexels.com/join/](https://www.pexels.com/join/)
   - Sign up with email or social login

2. **Get API Key**
   - Visit [https://www.pexels.com/api/](https://www.pexels.com/api/)
   - Click "Get Started" or "Your API Key"
   - Your API key will be displayed immediately
   - Copy the key

3. **Add to Environment Variables**
   - Add to your `.env` file:
     ```
     PEXELS_API_KEY=your_api_key_here
     ```

### Rate Limits
- **Free tier**: 200 requests/hour
- No credit card required
- Plenty for development and personal use

---

## 📝 Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then edit `.env` with your keys:

```env
# Unsplash
UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here

# Pexels
PEXELS_API_KEY=your_pexels_api_key_here
```

---

## ⚠️ Important Notes

1. **Never commit `.env`** to version control (it's in `.gitignore`)
2. **Keep your keys secret** - don't share them publicly
3. **For production deployment** on Vercel:
   - Add environment variables in Vercel dashboard
   - Settings → Environment Variables
   - Add each key separately

---

## 🧪 Testing Without API Keys

The application includes fallback images from Unsplash's public CDN, so it will work even without API keys, though with limited variety.

To get the full experience with dynamic image fetching, set up both APIs.

---

## 📊 Rate Limit Tips

### During Development:
- Test with stored/cached images when possible
- Use the fallback mode to avoid hitting limits
- Clear rate limit resets every hour

### For Production:
- Apply for Unsplash Production access (5,000 req/hr)
- Consider adding image caching
- Implement request debouncing

---

## 🆘 Troubleshooting

### "API key not configured" warning
- Check that `.env` file exists in root directory
- Verify variable names match exactly: `UNSPLASH_ACCESS_KEY` and `PEXELS_API_KEY`
- Restart the dev server after adding new environment variables

### Images not loading
- Check browser console for errors
- Verify API keys are valid
- Check rate limits haven't been exceeded
- Try the fallback images mode

### Still having issues?
- Check that both API keys are in `.env`
- Make sure there are no quotes around the keys in `.env`
- Restart your development server

---

## ✅ Verification

Once set up, you should see:
1. No API warnings in the console
2. Images loading from both Unsplash and Pexels
3. Varied results on regeneration

Happy moodboard creating! ✨

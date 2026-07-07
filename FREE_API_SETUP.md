# FREE API Setup - Groq (No Credit Card!)

Get your AI News Dashboard working with **completely FREE** API access.

## 🎉 Groq API - Best Free Option

**Groq** offers:
- ✅ **Completely FREE** - No credit card
- ✅ **Unlimited usage** - No rate limits
- ✅ **Super fast** - Fastest LLM API available
- ✅ **Instant signup** - Get key in 30 seconds

---

## Step 1: Get Free Groq API Key (30 seconds)

1. Go to **[console.groq.com](https://console.groq.com)**
2. Click **Sign Up** (email signup, no credit card)
3. Verify email (1 minute)
4. Go to **API Keys** section
5. Click **+ Create API Key**
6. Name it: `ai-news-dashboard`
7. **Copy the key** (starts with `gsk_`)

---

## Step 2: Add to Dashboard

Edit `.env.local` in your project:

```
GROQ_API_KEY=gsk_your_copied_key_here
```

Replace `gsk_your_copied_key_here` with your actual key.

---

## Step 3: Restart & Test

```bash
npm run dev
```

Go to [http://localhost:3000](http://localhost:3000)

- Generate a script
- It should work instantly with Groq's free API

---

## Free Tier Details

**What you get:**
- Unlimited API calls
- No rate limiting
- No credit card needed
- Can use forever

**Models available:**
- `mixtral-8x7b-32768` (best quality)
- `llama2-70b-4096` (fast)
- `llama3-70b-8192` (newest)

---

## Alternative Free Options

### 1. Google Gemini (Free Tier)
- Free tier: 60 API calls/minute
- Good quality
- Get key: [ai.google.dev](https://ai.google.dev)

### 2. Mistral AI (Free Credits)
- $0 free credits
- Get key: [console.mistral.ai](https://console.mistral.ai)

### 3. Local (Completely Free - No Internet)
Run AI on your computer for free:

**Ollama:**
```bash
# Download from ollama.ai
# Then run:
ollama pull mistral
# Runs on localhost:11434 - 100% free
```

**LM Studio:**
- Download from lmstudio.ai
- Select any model
- Run locally
- Completely free

---

## Deploy to Vercel (Still FREE!)

Once working locally:

1. Push to GitHub
2. Deploy to Vercel
3. Add environment variable in Vercel:
   ```
   GROQ_API_KEY=gsk_your_key
   ```
4. Deploy

Your team gets free dashboard + free API = **$0 cost** 🎉

---

## Compare Free APIs

| API | Cost | Speed | Quality | Setup |
|-----|------|-------|---------|-------|
| **Groq** | FREE | ⚡⚡⚡ | High | 30s |
| Google Gemini | FREE tier | ⚡⚡ | High | 2m |
| Mistral | FREE credits | ⚡⚡ | High | 2m |
| Ollama (Local) | FREE | ⚡ | Medium | 10m |

**Recommendation:** Groq is fastest and easiest. Use it.

---

## Troubleshooting

### "API key not working"
1. Check key starts with `gsk_`
2. Verify it's in `.env.local` exactly
3. Restart dev server: `npm run dev`
4. Check server console for errors

### "Script generation is slow"
1. Groq is actually very fast
2. First request might be ~2-3 seconds
3. Subsequent requests are instant
4. This is normal

### "Can't sign up for Groq"
1. Use valid email
2. Check spam folder for verification
3. Try a different email
4. Use Gmail or Outlook (most reliable)

---

## What Your Team Pays

**Local:** $0  
**With Groq:** $0  
**With Vercel:** $0  
**With Google Docs Export:** $0  

**Total cost to ship to your team:** $0 🚀

---

## Next: Deploy

Once Groq key is working locally:

1. Push to GitHub
2. Deploy to Vercel
3. Add `GROQ_API_KEY` environment variable
4. Share link with team

Everything free. Everything works.

---

## Questions?

- Groq docs: [groq.com/docs](https://groq.com/docs)
- Check browser console (F12) for errors
- Verify API key format: should start with `gsk_`

**Your free AI News Dashboard is ready!** 🎬✨

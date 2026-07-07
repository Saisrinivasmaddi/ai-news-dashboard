# Quick Start Guide

Get the AI News Dashboard running in 3 minutes.

## Step 1: Get an API Key (1 min)

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Create a new API key
4. Copy it

## Step 2: Set Up Environment (1 min)

In the project directory, create `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Replace `sk-ant-your-key-here` with your actual key.

## Step 3: Run (1 min)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## That's It!

You now have:
- ✅ A clean dashboard with AI news cards
- ✅ One-click script generation
- ✅ Multiple writing frameworks
- ✅ Copy-ready scripts for social media

## First Time Using

1. **Browse News** - Scroll through AI news cards
2. **Click any "Generate Script"** button
3. **Choose a Framework** - Pick from: Addiction, Comparison, FOMO, Storytelling
4. **Click "Generate Script"**
5. **Copy the output** - Use "Copy hook" or "Copy script"

## Add Your Own Framework

Create a file `lib/frameworks/myframework.md`:

```markdown
# My Framework

## Description
What this framework is for.

## Writing Rules
- Rule 1
- Rule 2

## Tone
Conversational, urgent, inspiring, etc.

## Structure
1. **Opening** - The hook
2. **Middle** - The explanation
3. **Closing** - The call to action

## Prompt Template
You are a viral short-form video script writer. Create a 30-second script that [your instructions].

News: {{NEWS}}

Generate only the script content, no labels.
```

Restart the dev server, and your framework appears automatically.

## Pro Tips

- **Copy Buttons**: Click "Copy hook" or "Copy script" to quickly copy to clipboard
- **Multiple Frameworks**: Each framework produces very different scripts - try them all for the same news
- **Edit & Export**: Take the generated script into your video editor (CapCut, Adobe Premiere, etc.)

## Need Help?

Check the full [README_APP.md](README_APP.md) for:
- Detailed setup
- Project structure
- Wiring real news sources
- Troubleshooting

## What's Next?

Ready to integrate real news?

1. Replace mock data in `lib/mock-news.ts`
2. Add RSS feed parsing
3. Implement deduplication
4. Wire up `/api/news` endpoint

Frameworks like Addiction and Comparison will automatically apply to your real news.

---

**From AI news to polished script in under 1 minute.** 🚀

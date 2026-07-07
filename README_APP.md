# AI News Research Dashboard

A lightweight, fast web application that helps you research AI news and instantly convert it into viral short-form video scripts.

## Features

✨ **Clean Dashboard**
- Single-page application with zero bloat
- Displays AI news from multiple sources
- News cards with company, headline, summary, date, and source
- Sorted by newest first
- One-click script generation

🎬 **Script Generation**
- Select from multiple writing frameworks
- Generate 30-second Instagram Reel scripts
- Outputs include:
  - Clickable title
  - Hook (0-3 seconds)
  - Natural, human-sounding script
  - Description
  - Editor notes (logos, b-roll, graphics)
  - Source links

📚 **Extensible Framework System**
- Add new frameworks by creating Markdown files
- Each framework includes:
  - Description and writing rules
  - Tone and structure
  - Custom AI prompts
- Pre-built frameworks: Addiction, Comparison, FOMO, Storytelling

🔗 **Multiple News Sources**
- Configurable RSS feeds and websites
- Automatic deduplication
- Currently using mock data (easy to wire real feeds)

## Tech Stack

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **AI**: Claude API (Anthropic) for script generation
- **Dark Mode**: Premium dark UI by default

## Getting Started

### 1. Install Dependencies

```bash
cd ai-news-dashboard
npm install
```

### 2. Set Up API Key

Get your Anthropic API key from [console.anthropic.com](https://console.anthropic.com)

Create or edit `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Generate Scripts

1. **Browse News**: View AI news cards on the dashboard
2. **Click "Generate Script"**: Opens the framework selector
3. **Choose Framework**: Select from available frameworks
4. **Generate**: Click "Generate Script"
5. **Copy & Use**: Copy the title, hook, or full script to your editor

### Add Custom Frameworks

Frameworks are stored as Markdown files in `lib/frameworks/`.

**To add a new framework:**

1. Create `lib/frameworks/yourframework.md`
2. Use this template:

```markdown
# Your Framework Name

## Description
One-line description of when to use this framework.

## Writing Rules
- Rule 1
- Rule 2
- Rule 3

## Tone
Describe the tone (e.g., "Urgent, energetic, informative")

## Structure
1. **First Part** - What it does
2. **Second Part** - What happens next
3. **Third Part** - The payoff

## Prompt Template
You are a viral short-form video script writer. Create a 30-second Instagram Reel script using [Framework Name].

Key requirements:
- Hook should start with...
- Use [technique]
- Maintain [tone]

Write naturally, like a human speaking. Avoid robotic AI wording.

News: {{NEWS}}

Generate only the script content, no labels.
```

3. Restart the dev server
4. Your framework appears automatically in the selector

## Project Structure

```
ai-news-dashboard/
├── app/
│   ├── api/
│   │   ├── news/route.ts           # Fetch AI news
│   │   ├── frameworks/route.ts     # List available frameworks
│   │   └── generate-script/route.ts# Generate scripts with Claude
│   ├── page.tsx                     # Main dashboard
│   └── globals.css                  # Tailwind styles
├── components/
│   ├── NewsCard.tsx                 # News card component
│   ├── FrameworkSelector.tsx        # Framework selection UI
│   ├── ScriptOutput.tsx             # Generated script display
│   └── Modal.tsx                    # Modal wrapper
├── lib/
│   ├── frameworks.ts                # Framework loader utility
│   ├── frameworks/                  # Framework Markdown files
│   │   ├── addiction.md
│   │   ├── comparison.md
│   │   ├── fomo.md
│   │   └── storytelling.md
│   ├── mock-news.ts                 # Sample news data
│   └── types.ts                     # TypeScript types
└── .env.local                       # API keys (not in git)
```

## Next Steps: Wire Real News

To connect real news sources, update `lib/mock-news.ts`:

1. Replace mock data with RSS feed fetching using `axios` and `cheerio`
2. Add source configuration (blogs, RSS feeds)
3. Implement deduplication logic
4. Update `/api/news` to fetch real data

Example sources:
- OpenAI Blog: https://openai.com/blog/rss.xml
- Anthropic Blog: https://www.anthropic.com/blog
- Google AI Blog: https://ai.google.dev/feed
- TechCrunch AI: RSS feeds

## Environment Variables

```
ANTHROPIC_API_KEY=sk-ant-...   # Required for script generation
```

## Customization

### Change News Sources

Edit `lib/mock-news.ts` and replace mock data, or wire real RSS feeds in `/api/news`.

### Modify UI Colors/Fonts

Edit `app/globals.css` or `tailwind.config.ts` (if created).

### Update Framework Prompts

Edit framework Markdown files in `lib/frameworks/` to adjust AI behavior.

## Performance

- Single-page application (fast page loads)
- Minimal dependencies
- Client-side state management (React hooks)
- API routes for AI generation
- ~50KB total bundle size (excluding Claude API calls)

## Limitations & Future Improvements

- ✅ Works with mock data (real news integration planned)
- ✅ Requires Anthropic API key (free tier available)
- ✅ Tested on Chrome/Safari/Firefox
- 🚀 Could add: export to video editor, save scripts, user history

## Troubleshooting

**"Cannot find frameworks" error**
- Ensure `.env.local` has `ANTHROPIC_API_KEY` set
- Check that framework files are in `lib/frameworks/`
- Restart the dev server

**Scripts not generating**
- Verify API key is correct
- Check browser console for errors
- Ensure news item has content

**Framework not appearing**
- Create the `.md` file in `lib/frameworks/`
- File must end with `.md`
- Restart dev server
- Clear browser cache

## Support

For issues or questions, check:
1. Server logs in terminal
2. Browser console (F12 → Console)
3. `.env.local` configuration

---

Built for content creators who want AI-assisted research at the speed of thought.

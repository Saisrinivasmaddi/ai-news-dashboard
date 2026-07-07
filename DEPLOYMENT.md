# Deploy to Vercel (Free Hosting)

Share your AI News Dashboard with your team in 5 minutes.

## Step 1: Push to GitHub

1. Create a new GitHub repository: [github.com/new](https://github.com/new)
   - Name: `ai-news-dashboard`
   - Keep it **Public** (so Vercel can access it)
   - **Do NOT add README, .gitignore, or license** (we already have these)

2. Push your code:

```bash
cd C:\Users\indne\OneDrive\Desktop\MANAGEMENT\ai-news-dashboard
git remote add origin https://github.com/YOUR_USERNAME/ai-news-dashboard.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → Sign up with GitHub
3. Click **Add New...** → **Project**
4. Select your `ai-news-dashboard` repository
5. Click **Import**

### Configure Environment Variables

1. In the **Environment Variables** section, add:

```
GROQ_API_KEY=gsk_your_actual_key_here
```

**Get your FREE API key from [console.groq.com](https://console.groq.com)**
- No credit card needed
- Completely free
- Takes 30 seconds

2. Click **Deploy**

Vercel will build and deploy your app in ~2 minutes.

## Step 3: Share Your Live Link

Once deployed, you'll get a URL like:
```
https://ai-news-dashboard-yourname.vercel.app
```

**Share this link with your team!** They can:
- ✅ View AI news cards
- ✅ Generate scripts
- ✅ Export to Google Docs
- ✅ Download formatted DOCX files

No installation needed—it's live and shareable.

## Using the Export to Google Docs Feature

Once a script is generated:

1. Click **"Export to Google Docs"** button
2. A DOCX file downloads to your computer
3. Open Google Drive
4. Click **"New"** → **"File upload"**
5. Upload the DOCX file
6. Right-click → **"Open with"** → **"Google Docs"**

The script will have:
- ✅ Properly formatted title and sections
- ✅ Centered headings
- ✅ Bulleted editor notes
- ✅ Blue hyperlinks for sources
- ✅ Professional spacing and alignment

You can then:
- Edit and format further in Google Docs
- Share with your team
- Publish directly

## Automatic Deployments

Every time you push to GitHub, Vercel automatically redeploys. So if you:
- Add new frameworks
- Update news sources
- Change the UI

Just commit and push:

```bash
git add .
git commit -m "Your change description"
git push origin main
```

And your live site updates automatically!

## Common Issues

### "Deploy failed" / "Build error"

Check the Vercel build logs:
1. Go to your project on vercel.com
2. Click **Deployments**
3. Click the failed deployment
4. Scroll to see error messages

Usually it's because:
- `ANTHROPIC_API_KEY` isn't set → Add it to Environment Variables
- Missing dependency → Run `npm install` locally and recommit

### Scripts not generating

1. Check your `ANTHROPIC_API_KEY` is correct
2. Ensure it's set in Vercel Environment Variables
3. Try regenerating locally first to confirm it works

### Export button doesn't work

Make sure you're on the latest deploy (Vercel should show "Ready" status).

## Update Live Site

To add new frameworks or features:

1. Make your changes locally
2. Test with `npm run dev`
3. Commit: `git commit -m "description"`
4. Push: `git push origin main`
5. Vercel redeploys automatically (~2 min)

## Share with Team

Send them your Vercel URL:

```
https://ai-news-dashboard-yourname.vercel.app
```

They can:
- ✅ Use immediately (no setup needed)
- ✅ Generate scripts
- ✅ Export to Google Docs
- ✅ Download DOCX files

No API keys, no installation—just works!

## Next Steps

1. **Add real news sources** in `lib/mock-news.ts`:
   - Replace with actual RSS feeds
   - Or API integration
   - Then redeploy (it auto-updates)

2. **Create more frameworks** in `lib/frameworks/`:
   - Add new `.md` files
   - Redeploy
   - They appear automatically

3. **Customize UI**:
   - Edit `app/globals.css`
   - Change colors/fonts
   - Redeploy

4. **Monitor usage**:
   - Vercel dashboard shows analytics
   - Free tier includes up to 100 deployments/month

## Pricing

✅ **Free forever** for:
- Unlimited deployments
- Up to 100GB/month bandwidth
- Fast CDN globally

You only pay if you exceed free limits (very unlikely for a small team).

## Support

Need help?
- Vercel docs: [vercel.com/docs](https://vercel.com/docs)
- Anthropic API docs: [claude.ai/docs](https://claude.ai/docs)
- GitHub issues: [Create an issue](https://github.com/new-issue)

---

Your AI News Dashboard is now live and shareable with your entire team! 🚀

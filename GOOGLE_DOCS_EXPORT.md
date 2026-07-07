# Export Scripts to Google Docs

The AI News Dashboard now generates professionally formatted Word documents that can be opened in Google Docs.

## How It Works

After generating a script, you'll see two buttons:

- **"Export to Google Docs"** (blue) - Downloads a formatted DOCX file
- **"Close"** (gray) - Close the modal

## Step-by-Step: From Script to Google Doc

### 1. Generate a Script

On the dashboard:
1. Click any news card's **"Generate Script"** button
2. Choose a framework
3. Click **"Generate Script"**

You'll see:
- Title
- Hook (0-3 seconds)
- 30-second script
- Description
- Editor notes
- Sources

### 2. Export to DOCX

Click **"Export to Google Docs"**

A `.docx` file downloads to your computer with a name like:
```
openai_just_changed_everything_with_gpt5_beta_now.docx
```

### 3. Open in Google Docs

**Option A: Upload to Google Drive**
1. Go to [drive.google.com](https://drive.google.com)
2. Click **+ New** → **File upload**
3. Select your DOCX file
4. Right-click the file → **Open with** → **Google Docs**
5. Click **"Open in Google Docs"**

**Option B: Upload to Existing Folder**
1. Open your Google Drive folder
2. Drag & drop the DOCX file into Google Drive
3. Double-click to open
4. Google Docs opens it automatically

## What's Formatted in the Google Doc

✅ **Title**
- Large, bold, centered
- Your script's generated title

✅ **Company Name**
- Italic subtitle showing the news source

✅ **Hook Section**
- Clear heading
- Italicized hook text
- Ready for 0-3 second video opening

✅ **Script Section**
- Heading
- Full 30-second script
- Proper line breaks and spacing

✅ **Description Section**
- Heading
- News summary

✅ **Editor Notes**
- Bulleted list with:
  - Logo recommendations
  - B-roll suggestions
  - Text overlay ideas
  - Graphics recommendations
  - Animation hints

✅ **Sources**
- Blue hyperlinks
- Clickable source URLs

✅ **Professional Footer**
- Branding line
- "Generated with AI News Dashboard"

## Edit in Google Docs

Once in Google Docs, you can:

### Formatting
- ✅ Change fonts (default: Arial)
- ✅ Adjust sizes
- ✅ Change colors
- ✅ Add bold/italics
- ✅ Adjust spacing

### Content
- ✅ Edit the hook
- ✅ Refine the script
- ✅ Add or remove notes
- ✅ Fix typos
- ✅ Reword sections

### Sharing
- ✅ Click **Share** → add team members
- ✅ Set permissions (Edit/View)
- ✅ Create shareable links

### Publishing
- ✅ Download as PDF: **File** → **Download** → **PDF Document**
- ✅ Print: **File** → **Print**
- ✅ Email: **File** → **Email** → **This document**

## Example Workflow

**Time: 2 minutes from news to shareable Google Doc**

```
1. Dashboard (30s)
   ↓
2. Click "Generate Script" (30s)
   ↓
3. Choose Framework (30s)
   ↓
4. Wait for generation (30s)
   ↓
5. Click "Export to Google Docs" (5s)
   ↓
6. File downloads (10s)
   ↓
7. Upload to Google Drive (20s)
   ↓
8. Open in Google Docs (5s)
   ↓
9. Edit & Share! ✨
```

## Team Collaboration

### Share with Team

1. Export script
2. Upload to Google Drive
3. Click **Share**
4. Add team members' emails
5. Choose permissions:
   - **Viewer** - Can read only
   - **Commenter** - Can comment
   - **Editor** - Can edit

### Comment & Feedback

Team members can:
- 💬 Leave comments
- ✏️ Suggest edits (turn on Suggesting mode)
- 👍 Agree/disagree on changes

### Version History

Google Docs tracks all changes:
- **File** → **Version history** → **See version history**
- Restore previous versions if needed

## Troubleshooting

### Export button doesn't work

**Problem:** Clicking "Export to Google Docs" does nothing

**Solutions:**
1. Check internet connection
2. Try a different browser (Chrome/Firefox/Safari)
3. Refresh the page
4. Check browser console (F12) for errors

### DOCX file won't open

**Problem:** Downloaded DOCX won't open on your computer

**Solutions:**
1. Make sure the download completed (check Downloads folder)
2. Try opening with Microsoft Word, Google Docs, or LibreOffice
3. The file might be corrupted—try exporting again

### Formatting looks wrong in Google Docs

**Problem:** Spacing/alignment looks odd when opened

**Solutions:**
1. Google Docs automatically reformats DOCX files
2. You can adjust:
   - Font sizes
   - Line spacing
   - Margins
   - Alignment
3. Click **File** → **Page setup** to customize

### Can't share the document

**Problem:** Can't invite team members

**Solutions:**
1. Make sure the document is in your Google Drive
2. Click **Share** button (top right)
3. Enter team member email addresses
4. Select permission level
5. Click **Share**

## Pro Tips

💡 **Batch Export Scripts**
- Generate multiple scripts
- Export each one
- Create a folder in Google Drive
- Upload all at once
- Share the folder with team

💡 **Reuse Frameworks**
- Generate the same news with different frameworks
- Export each one
- Compare versions
- Choose the best one

💡 **Document Templates**
- Once you export, customize the formatting
- Save as a Google Docs template
- Use "Template gallery" for future scripts

💡 **Comments for Team**
- Use Suggesting mode
- Leave editor notes
- Team reviews and approves changes
- One-click accept changes

💡 **PDF Ready**
- Export is ready for printing
- Perfect for handing off to video editors
- Include in project briefs

## API Details (Advanced)

The export feature:
- Uses the **docx** library to generate DOCX files
- Sends to `/api/export-document` endpoint
- Returns formatted Word document
- Browser downloads as attachment

You can:
- ✅ Customize formatting in `lib/doc-generator.ts`
- ✅ Change fonts, sizes, colors
- ✅ Add/remove sections
- ✅ Adjust spacing

---

**From AI script to team-ready Google Doc in seconds.** 🎬📄

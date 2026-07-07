import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;

export async function POST(request: NextRequest) {
  try {
    const { headline, summary, company } = await request.json();

    if (!headline || !summary) {
      return NextResponse.json({ error: 'Missing data' }, { status: 400 });
    }

    const prompt = `Create a viral 30-second Instagram Reel script for this AI news:
Title: ${headline}
Summary: ${summary}

Generate ONLY the script content (no labels). Make it punchy, human-sounding, and compelling.`;

    if (!groq) {
      return NextResponse.json({
        title: headline,
        hook: 'Wait... did you see this?',
        script: `So ${company} just announced ${headline}. ${summary}. This is huge.`,
        description: summary,
        editorNotes: ['Add company logo', 'Show headline as text'],
        sources: [],
      });
    }

    const response = await groq.chat.completions.create({
      model: 'mixtral-8x7b-32768',
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    });

    const script = response.choices[0].message.content || '';

    return NextResponse.json({
      title: headline,
      hook: script.split('\n')[0],
      script,
      description: summary,
      editorNotes: ['Add company branding', 'Show key quote', 'Include transition effects'],
      sources: [],
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

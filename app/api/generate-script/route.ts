import { NextRequest, NextResponse } from 'next/server';
import { loadFramework } from '@/lib/frameworks';
import { GeneratedScript } from '@/lib/types';
import Anthropic from '@anthropic-ai/sdk';

const client = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export async function POST(request: NextRequest) {
  try {
    const { newsItem, frameworkName } = await request.json();

    if (!newsItem || !frameworkName) {
      return NextResponse.json(
        { error: 'Missing newsItem or frameworkName' },
        { status: 400 }
      );
    }

    const framework = await loadFramework(frameworkName);
    if (!framework) {
      return NextResponse.json(
        { error: 'Framework not found' },
        { status: 404 }
      );
    }

    let script: GeneratedScript;

    if (client) {
      // Use real Claude API
      script = await generateScriptWithClaude(newsItem, framework);
    } else {
      // Use mock generation
      script = generateMockScript(newsItem, framework);
    }

    return NextResponse.json(script);
  } catch (error) {
    console.error('Error generating script:', error);
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    );
  }
}

async function generateScriptWithClaude(
  newsItem: any,
  framework: any
): Promise<GeneratedScript> {
  const newsContext = `
Company: ${newsItem.company}
Headline: ${newsItem.headline}
Summary: ${newsItem.summary}
Source: ${newsItem.source}
`;

  const prompt = framework.prompt.replace('{{NEWS}}', newsContext);

  const response = await client!.messages.create({
    model: 'claude-opus-4-1',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const scriptContent =
    response.content[0].type === 'text' ? response.content[0].text : '';

  // Parse the structured output
  const title = extractSection(scriptContent, 'title') || generateTitle(newsItem);
  const hook = extractSection(scriptContent, 'hook') || generateHook(newsItem);
  const script = extractSection(scriptContent, 'script') || scriptContent.slice(0, 500);
  const description =
    extractSection(scriptContent, 'description') || newsItem.summary;
  const editorNotes = extractEditorNotes(scriptContent);

  return {
    title,
    hook,
    script,
    description,
    editorNotes,
    sources: [newsItem.sourceUrl],
  };
}

function generateMockScript(newsItem: any, framework: any): GeneratedScript {
  const title = `${newsItem.company} Just Changed Everything with ${newsItem.headline.split(' ').slice(0, 3).join(' ')}`;

  const hook = `Wait... did you see what ${newsItem.company} just announced? This changes EVERYTHING.`;

  const script = `So here's what just happened. ${newsItem.company} announced ${newsItem.headline}.

Most people are missing why this matters. It's not just another AI update.

This fundamentally shifts how we think about [problem area].

Here's the thing: ${newsItem.summary.split('.')[0]}.

And that means... everything else just got disrupted.

What's your take? Is this the biggest move of the year?`;

  const editorNotes = [
    `Open with ${newsItem.company} logo or branding`,
    'Show key quote or headline as text overlay',
    'Include screenshot of announcement',
    'Add transition effects between sections',
    'Use subtle background B-roll of AI/tech',
    'End screen: Link to full announcement',
  ];

  return {
    title,
    hook,
    script,
    description: newsItem.summary,
    editorNotes,
    sources: [newsItem.sourceUrl],
  };
}

function extractSection(content: string, section: string): string {
  const regex = new RegExp(`### ${section}[\\s\\S]*?\\n(.+?)(?=###|$)`, 'i');
  const match = content.match(regex);
  return match ? match[1].trim() : '';
}

function extractEditorNotes(content: string): string[] {
  const notesSection = extractSection(content, 'editor notes');
  if (!notesSection) return [];
  return notesSection
    .split('\n')
    .filter(line => line.trim())
    .map(line => line.replace(/^[-•*]\s*/, '').trim());
}

function generateTitle(newsItem: any): string {
  return `${newsItem.company}: ${newsItem.headline}`;
}

function generateHook(newsItem: any): string {
  return `Wait... ${newsItem.company} just did something nobody expected.`;
}

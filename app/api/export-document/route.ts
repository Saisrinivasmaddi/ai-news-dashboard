import { NextRequest, NextResponse } from 'next/server';
import { generateScriptDocument } from '@/lib/doc-generator';
import { GeneratedScript } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { script, company } = await request.json();

    if (!script) {
      return NextResponse.json(
        { error: 'Missing script data' },
        { status: 400 }
      );
    }

    const buffer = await generateScriptDocument(script as GeneratedScript, company || 'AI News');

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${script.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.docx"`,
      },
    });
  } catch (error) {
    console.error('Error generating document:', error);
    return NextResponse.json(
      { error: 'Failed to generate document' },
      { status: 500 }
    );
  }
}

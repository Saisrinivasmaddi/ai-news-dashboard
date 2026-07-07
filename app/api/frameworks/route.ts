import { NextResponse } from 'next/server';
import { loadFrameworks } from '@/lib/frameworks';

export async function GET() {
  try {
    const frameworks = await loadFrameworks();
    return NextResponse.json(frameworks);
  } catch (error) {
    console.error('Error loading frameworks:', error);
    return NextResponse.json(
      { error: 'Failed to load frameworks' },
      { status: 500 }
    );
  }
}

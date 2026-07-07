import { NextResponse } from 'next/server';
import { getMockNews } from '@/lib/mock-news';

export async function GET() {
  try {
    // TODO: Replace with real news fetching from RSS feeds
    const news = getMockNews();
    return NextResponse.json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    );
  }
}

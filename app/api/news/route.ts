import { NextResponse } from 'next/server';
import { getMockNews } from '@/lib/mock-news';

export async function GET() {
  const news = getMockNews();
  return NextResponse.json(news);
}

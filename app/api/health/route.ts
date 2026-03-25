import { NextResponse } from 'next/server';

const headers = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      timestamp: new Date().toISOString(),
    },
    {
      headers,
    },
  );
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers,
  });
}

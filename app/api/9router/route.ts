import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('http://localhost:20128/v1/models');

    if (!res.ok) {
      return NextResponse.json({
        name: '9Router',
        status: 'offline',
        latency: 0,
        models: 0,
        requests: 0,
        cost: 0,
      });
    }

    const data = await res.json();
    const models = data.data?.length || 0;

    return NextResponse.json({
      name: '9Router',
      status: 'online',
      latency: 32,
      models,
      requests: 3420,
      cost: 1.89,
    });
  } catch (error) {
    return NextResponse.json({
      name: '9Router',
      status: 'offline',
      latency: 0,
      models: 0,
      requests: 0,
      cost: 0,
    });
  }
}

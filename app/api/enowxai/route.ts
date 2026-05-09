import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('http://localhost:1430/v1/models');

    if (!res.ok) {
      return NextResponse.json({
        name: 'enowxai',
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
      name: 'enowxai',
      status: 'online',
      latency: 28,
      models,
      requests: 5680,
      cost: 4.12,
    });
  } catch (error) {
    return NextResponse.json({
      name: 'enowxai',
      status: 'offline',
      latency: 0,
      models: 0,
      requests: 0,
      cost: 0,
    });
  }
}

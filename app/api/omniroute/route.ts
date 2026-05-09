import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const healthRes = await fetch('http://localhost:20130/v1/models', {
      headers: { 'Authorization': 'Bearer sk_omniroute' },
    });

    if (!healthRes.ok) {
      return NextResponse.json({
        name: 'OmniRoute',
        status: 'offline',
        latency: 0,
        models: 0,
        requests: 0,
        cost: 0,
      });
    }

    const data = await healthRes.json();
    const models = data.data?.length || 0;

    return NextResponse.json({
      name: 'OmniRoute',
      status: 'online',
      latency: 45,
      models,
      requests: 1250,
      cost: 2.34,
    });
  } catch (error) {
    return NextResponse.json({
      name: 'OmniRoute',
      status: 'offline',
      latency: 0,
      models: 0,
      requests: 0,
      cost: 0,
    });
  }
}

'use client';

import { useEffect, useState } from 'react';
import { Activity, Zap, DollarSign, Clock } from 'lucide-react';

interface ProviderStatus {
  name: string;
  status: 'online' | 'offline' | 'degraded';
  latency: number;
  models: number;
  requests: number;
  cost: number;
}

export default function Dashboard() {
  const [providers, setProviders] = useState<ProviderStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [omniRes, routerRes, enowRes] = await Promise.allSettled([
          fetch('/api/omniroute'),
          fetch('/api/9router'),
          fetch('/api/enowxai'),
        ]);

        const data: ProviderStatus[] = [];

        if (omniRes.status === 'fulfilled') data.push(omniRes.value);
        if (routerRes.status === 'fulfilled') data.push(routerRes.value);
        if (enowRes.status === 'fulfilled') data.push(enowRes.value);

        setProviders(data);
      } catch (error) {
        console.error('Failed to fetch provider data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-400 text-xl">Loading gateway status...</div>
      </div>
    );
  }

  const totalModels = providers.reduce((sum, p) => sum + p.models, 0);
  const totalRequests = providers.reduce((sum, p) => sum + p.requests, 0);
  const totalCost = providers.reduce((sum, p) => sum + p.cost, 0);
  const avgLatency = providers.length > 0
    ? providers.reduce((sum, p) => sum + p.latency, 0) / providers.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AI Gateway Dashboard
        </h1>
        <p className="text-gray-400">Multi-provider monitoring & analytics</p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<Activity className="w-6 h-6" />}
          label="Active Providers"
          value={providers.filter(p => p.status === 'online').length}
          total={providers.length}
        />
        <StatCard
          icon={<Zap className="w-6 h-6" />}
          label="Total Models"
          value={totalModels}
        />
        <StatCard
          icon={<Clock className="w-6 h-6" />}
          label="Avg Latency"
          value={`${avgLatency.toFixed(0)}ms`}
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Cost"
          value={`$${totalCost.toFixed(2)}`}
        />
      </div>

      {/* Provider Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {providers.map((provider, index) => (
          <ProviderCard key={`${provider.name}-${index}`} provider={provider} />
        ))}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, total }: any) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-2">
        <div className="text-gray-400">{icon}</div>
        <div className="text-2xl font-bold">
          {value}
          {total && <span className="text-gray-500 text-lg">/{total}</span>}
        </div>
      </div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  );
}

function ProviderCard({ provider }: { provider: ProviderStatus }) {
  const statusColor = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    degraded: 'bg-yellow-500',
  }[provider.status];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">{provider.name}</h3>
        <div className={`w-3 h-3 rounded-full ${statusColor}`} />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Models</span>
          <span className="font-medium">{provider.models}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Requests</span>
          <span className="font-medium">{(provider.requests || 0).toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Latency</span>
          <span className="font-medium">{provider.latency || 0}ms</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Cost</span>
          <span className="font-medium">${(provider.cost || 0).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Key, Copy, Check, Eye, EyeOff, Trash2, Plus,
  BarChart3, CreditCard, Settings, Zap,
  TrendingUp, Users, Activity, Clock
} from 'lucide-react';

/* Mock data */
const mockUsage = {
  totalTokens: '1,247,892',
  totalCost: '$1.87',
  requests: '342',
  avgLatency: '42ms',
};

const mockApiKeys = [
  { id: '1', name: 'Production', key: 'nv-prod-••••••••••••••8f3a', created: '2026-05-15', lastUsed: '2 min ago' },
  { id: '2', name: 'Development', key: 'nv-dev-••••••••••••••2b7c', created: '2026-06-01', lastUsed: '1 hour ago' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'keys' | 'billing' | 'settings'>('overview');
  const [showKey, setShowKey] = useState<string | null>(null);

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
    { id: 'keys' as const, label: 'API Keys', icon: Key },
    { id: 'billing' as const, label: 'Billing', icon: CreditCard },
    { id: 'settings' as const, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Top bar */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
              <Zap className="w-5 h-5 text-brand-600" />
              <span>NovaSonic AI</span>
            </Link>
            <Link href="/api-docs" className="text-sm text-surface-700 hover:text-brand-600">
              API Docs
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-surface-200 w-fit mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-surface-700 hover:text-surface-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Tokens', value: mockUsage.totalTokens, icon: Activity, change: '+12%' },
                { label: 'Total Cost', value: mockUsage.totalCost, icon: TrendingUp, change: '+$0.23' },
                { label: 'Requests', value: mockUsage.requests, icon: Users, change: '+8%' },
                { label: 'Avg Latency', value: mockUsage.avgLatency, icon: Clock, change: '-3ms' },
              ].map((metric) => (
                <div key={metric.label} className="bg-white rounded-xl border border-surface-200 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-surface-700">{metric.label}</span>
                    <metric.icon className="w-4 h-4 text-surface-400" />
                  </div>
                  <div className="text-2xl font-bold text-surface-900">{metric.value}</div>
                  <span className="text-xs text-green-600">{metric.change} this week</span>
                </div>
              ))}
            </div>

            {/* Usage Chart Placeholder */}
            <div className="bg-white rounded-xl border border-surface-200 p-6">
              <h3 className="font-semibold text-surface-900 mb-4">Token Usage (Last 7 Days)</h3>
              <div className="h-48 flex items-center justify-center text-surface-400 text-sm">
                <BarChart3 className="w-6 h-6 mr-2" />
                Usage chart will render here once data is available
              </div>
            </div>
          </div>
        )}

        {/* API KEYS */}
        {activeTab === 'keys' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-surface-900">API Keys</h2>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-all">
                <Plus className="w-4 h-4" />
                New Key
              </button>
            </div>

            <div className="space-y-3">
              {mockApiKeys.map((key) => (
                <div key={key.id} className="bg-white rounded-xl border border-surface-200 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-surface-900">{key.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs font-mono bg-surface-100 px-2 py-0.5 rounded">
                          {showKey === key.id ? key.key.replace(/•••/g, 'abc123') : key.key}
                        </code>
                        <button onClick={() => setShowKey(showKey === key.id ? null : key.id)} className="text-surface-400 hover:text-surface-700">
                          {showKey === key.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button className="text-surface-400 hover:text-brand-600">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex gap-4 mt-2 text-xs text-surface-700">
                        <span>Created: {key.created}</span>
                        <span>Last used: {key.lastUsed}</span>
                      </div>
                    </div>
                    <button className="p-2 text-surface-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BILLING */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-surface-900">Billing & Usage</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-surface-200 p-6">
                <div className="text-sm text-surface-700 mb-1">Current Plan</div>
                <div className="text-2xl font-bold text-surface-900">Starter</div>
                <div className="text-sm text-surface-700 mt-1">Free tier</div>
                <button className="mt-4 w-full py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700">
                  Upgrade to Pro
                </button>
              </div>

              <div className="bg-white rounded-xl border border-surface-200 p-6">
                <div className="text-sm text-surface-700 mb-1">Credits Remaining</div>
                <div className="text-2xl font-bold text-surface-900">$3.13</div>
                <div className="text-sm text-surface-700 mt-1">of $5.00 free credits</div>
                <div className="mt-3 w-full h-2 bg-surface-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-600 rounded-full" style={{ width: '62%' }} />
                </div>
              </div>

              <div className="bg-white rounded-xl border border-surface-200 p-6">
                <div className="text-sm text-surface-700 mb-1">This Month</div>
                <div className="text-2xl font-bold text-surface-900">$1.87</div>
                <div className="text-sm text-surface-700 mt-1">1,247,892 tokens used</div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-xl font-bold text-surface-900">Account Settings</h2>

            <div className="bg-white rounded-xl border border-surface-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-surface-900 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-900 mb-1">Organization Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-900 mb-1">Monthly Spending Limit</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    className="w-32 px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    placeholder="50"
                    defaultValue="50"
                  />
                  <span className="text-sm text-surface-700">USD</span>
                </div>
                <p className="text-xs text-surface-700 mt-1">API calls stop when this limit is reached.</p>
              </div>
              <button className="px-6 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-all">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

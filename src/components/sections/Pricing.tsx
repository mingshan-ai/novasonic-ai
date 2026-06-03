'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { useState } from 'react';

const tiers = [
  {
    name: 'Starter',
    description: 'For hobby projects and prototyping',
    priceMonthly: 0,
    priceYearly: 0,
    tokens: '100K',
    features: [
      '100,000 tokens / month',
      '5 models included',
      'Community support',
      'API docs access',
      'Rate limit: 10 req/min',
    ],
    cta: 'Get Started Free',
    highlight: false,
  },
  {
    name: 'Pro',
    description: 'For indie developers and startups',
    priceMonthly: 29,
    priceYearly: 290,
    tokens: '5M',
    features: [
      '5,000,000 tokens / month',
      'All 20+ models included',
      'Priority support (email)',
      'Usage analytics dashboard',
      'Rate limit: 60 req/min',
      'Multi-key management',
    ],
    cta: 'Start Pro Plan',
    highlight: true,
  },
  {
    name: 'Business',
    description: 'For teams and production workloads',
    priceMonthly: 99,
    priceYearly: 990,
    tokens: '25M',
    features: [
      '25,000,000 tokens / month',
      'All models + custom routing',
      'Priority support (Slack)',
      'Advanced analytics & alerts',
      'Rate limit: 300 req/min',
      'Team management & SSO',
      '99.9% SLA guarantee',
    ],
    cta: 'Start Business Plan',
    highlight: false,
  },
];

const volumeDiscounts = [
  { tokens: '100M', price: '$249', perM: '$2.49' },
  { tokens: '500M', price: '$999', perM: '$1.99' },
  { tokens: '1B+', price: 'Custom', perM: 'Negotiable' },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-20 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-surface-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-surface-700">
            Pay only for what you use. No hidden fees. Start with $5 free credits.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 bg-white rounded-lg p-1 border border-surface-200">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                !yearly ? 'bg-brand-600 text-white shadow-sm' : 'text-surface-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                yearly ? 'bg-brand-600 text-white shadow-sm' : 'text-surface-700'
              }`}
            >
              Yearly <span className="text-xs opacity-75">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-6 border transition-all ${
                tier.highlight
                  ? 'border-brand-200 bg-white shadow-md scale-[1.02]'
                  : 'border-surface-200 bg-white'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-600 text-white text-xs font-medium rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="text-lg font-semibold text-surface-900">{tier.name}</h3>
              <p className="text-sm text-surface-700 mt-1">{tier.description}</p>

              <div className="mt-6">
                <span className="text-4xl font-bold text-surface-900">
                  ${yearly ? tier.priceYearly : tier.priceMonthly}
                </span>
                <span className="text-surface-700 ml-1">
                  {tier.priceMonthly === 0 ? '' : '/month'}
                </span>
              </div>

              <p className="text-sm text-surface-700 mt-1">
                {tier.tokens} tokens included
              </p>

              <Link
                href="/dashboard"
                className={`mt-6 block w-full text-center py-2.5 rounded-lg font-medium text-sm transition-all ${
                  tier.highlight
                    ? 'bg-brand-600 text-white hover:bg-brand-700'
                    : 'border border-surface-200 text-surface-900 hover:border-brand-300'
                }`}
              >
                {tier.cta}
              </Link>

              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-surface-700">
                    <Check className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Volume discounts */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-center text-surface-900 mb-8">
            Enterprise & Volume Discounts
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {volumeDiscounts.map((d) => (
              <div key={d.tokens} className="text-center p-4 rounded-lg border border-surface-200 bg-white">
                <div className="text-lg font-bold text-surface-900">{d.tokens}</div>
                <div className="text-brand-600 font-semibold">{d.price}</div>
                <div className="text-xs text-surface-700">{d.perM}/1M tokens</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

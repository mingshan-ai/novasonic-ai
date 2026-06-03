'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How is NovaSonic AI different from OpenAI or Anthropic?',
    a: 'We provide access to high-performance AI models (DeepSeek, Qwen, GLM, etc.) at 50-80% lower cost compared to OpenAI and Anthropic. Our API is fully OpenAI-compatible, meaning you can switch with zero code changes — just change the base URL and API key.',
  },
  {
    q: 'What models are available?',
    a: 'We offer 20+ models including DeepSeek V4 Pro/Flash, Qwen3.5 series, GLM-5, MiniMax M3, Kimi K2, and more. See our Models page for the full list with pricing and capability comparisons.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. We encrypt all data in transit (TLS 1.3) and at rest. We never store your prompts or completions, and your data is never used for model training. SOC 2 Type II certification is in progress.',
  },
  {
    q: 'Can I use this with my existing OpenAI-compatible code?',
    a: 'Absolutely. Just replace the base URL with https://api.novasonic.ai/v1 and your API key. All your existing code, SDKs, and tools (LangChain, LlamaIndex, etc.) will work immediately.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit/debit cards via Stripe, plus Apple Pay and Google Pay. For enterprise customers, we also support ACH/wire transfers and invoicing.',
  },
  {
    q: 'Do you offer volume discounts?',
    a: 'Yes. For usage over 100M tokens per month, we offer significant volume discounts. Contact us for custom enterprise pricing.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-surface-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-surface-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-surface-50 transition-colors"
              >
                <span className="font-medium text-surface-900 pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-surface-700 shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-surface-700 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

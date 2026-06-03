import Link from 'next/link';
import { ArrowRight, Zap, Shield, Globe, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden hero-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-200 bg-brand-50 text-brand-700 text-xs font-medium mb-8">
            <Zap className="w-3.5 h-3.5" />
            Up to 80% cheaper than US alternatives
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-surface-900 leading-tight">
            AI Models That Don&apos;t
            <br />
            <span className="gradient-text">Break the Bank</span>
          </h1>

          <p className="mt-6 text-lg text-surface-700 leading-relaxed max-w-2xl mx-auto">
            One API, all the models. Access DeepSeek, Qwen, GLM and more through
            a unified OpenAI-compatible interface. Pay in USD, save up to 80%
            compared to GPT-4, Claude, and Gemini.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition-all shadow-sm flex items-center justify-center gap-2 text-lg"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/api-docs"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-surface-200 text-surface-700 font-medium hover:border-brand-300 hover:text-brand-600 transition-all text-lg"
            >
              View API Docs
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-1 text-sm text-surface-700">
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4 text-brand-500" />
              $5 free credits
            </span>
            <span className="text-surface-300 mx-3">|</span>
            <span>No credit card required</span>
          </div>
        </div>

        {/* Code preview */}
        <div className="mt-16 max-w-2xl mx-auto animate-slide-up">
          <div className="rounded-xl border border-surface-200 bg-surface-900 overflow-hidden shadow-lg">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-800">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-xs text-surface-400">Terminal</span>
            </div>
            <pre className="p-5 bg-transparent text-surface-100 text-sm leading-relaxed">
              <code>{`# Install the SDK
npm install novasonic-ai

# Use it just like OpenAI
import NovaSonic from 'novasonic-ai'

const ai = new NovaSonic({ apiKey: 'nv-xxx' })

const response = await ai.chat.completions.create({
  model: 'deepseek-v4-pro',
  messages: [{ role: 'user', content: 'Hello!' }]
})`}</code>
            </pre>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '20+', label: 'AI Models' },
            { value: '<50ms', label: 'Avg Latency' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '80%', label: 'Cost Savings' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-brand-600">{stat.value}</div>
              <div className="text-sm text-surface-700 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
